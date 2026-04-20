require("dotenv").config();
console.log("MONGO_URL =", process.env.MONGO_URL);
const express = require("express");
const app = express();

const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const flash = require("connect-flash");
const bcrypt = require("bcrypt");
const Transaction = require("./models/transaction");
const User = require("./models/user");
const { Blockchain, Block } = require("./blockchain/blockchain");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.engine("ejs", ejsMate);

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.use(
    session({
        secret: process.env.SESSION_SECRET || "bank-secret-key",
        resave: false,
        saveUninitialized: false,
    })
);

app.use(flash());

app.use(async (req, res, next) => {
    if (req.session.userId) {
        try {
            const user = await User.findById(req.session.userId);
            res.locals.currentUser = user;
            res.locals.currentRole = user?.role;
        } catch (err) {
            res.locals.currentUser = null;
            res.locals.currentRole = null;
        }
    } else {
        res.locals.currentUser = null;
        res.locals.currentRole = null;
    }

    res.locals.success = req.flash("success") || [];
    res.locals.error = req.flash("error") || [];
    next();
});

const dbUrl = process.env.MONGO_URL;

if (!dbUrl) {
    console.log("❌ MONGO_URL not found");
    process.exit(1);
}

mongoose.connect(dbUrl)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.log("❌ DB Error:", err));

const asyncWrap = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

function isLoggedIn(req, res, next) {
    if (!req.session.userId) {
        req.flash("error", "Please login first");
        return res.redirect("/login");
    }
    next();
}

function isAdmin(req, res, next) {
    if (req.session.role !== "admin") {
        req.flash("error", "Access denied");
        return res.redirect("/dashboard");
    }
    next();
}

const myChain = new Blockchain();
const otpStore = {};

function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// HOME
app.get("/", (req, res) => {
    res.render("home");
});

app.get("/listings/new", (req, res) => {
    res.redirect("/register");
});

// AUTH
app.get("/register", (req, res) => {
    res.render("users/register");
});

app.post("/register", asyncWrap(async (req, res) => {
    const { fullName, email, mobile, accountNumber, password } = req.body;

    const existing = await User.findOne({
        $or: [{ email }, { accountNumber }],
    });

    if (existing) {
        req.flash("error", "User already exists");
        return res.redirect("/register");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
        fullName,
        email,
        mobile,
        accountNumber,
        password: hashedPassword,
        balance: 1000,
        role: "user",
    });

    req.flash("success", "Registration successful");
    res.redirect("/login");
}));

app.get("/login", (req, res) => {
    res.render("users/login");
});

app.post("/login", asyncWrap(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        req.flash("error", "User not found");
        return res.redirect("/login");
    }

    if (user.isBlocked) {
        req.flash("error", "Account blocked");
        return res.redirect("/login");
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
        req.flash("error", "Wrong password");
        return res.redirect("/login");
    }

    req.session.userId = user._id;
    req.session.email = user.email;
    req.session.role = user.role;

    req.flash("success", "Welcome!");
    res.redirect("/dashboard");
}));

app.get("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            req.flash("error", "Logout failed");
            return res.redirect("/dashboard");
        }
        res.redirect("/login");
    });
});

// DASHBOARD
app.get("/dashboard", isLoggedIn, asyncWrap(async (req, res) => {
    const user = await User.findById(req.session.userId);

    if (!user) {
        req.flash("error", "User not found. Please login again.");
        return res.redirect("/login");
    }

    res.render("users/dashboard", { user });
}));

// TRANSFER
app.get("/transfer", isLoggedIn, asyncWrap(async (req, res) => {
    const currentUser = await User.findById(req.session.userId);

    if (!currentUser) {
        req.flash("error", "User not found");
        return res.redirect("/login");
    }

    const users = await User.find({ _id: { $ne: req.session.userId } });

    res.render("transfer", {
        email: currentUser.email,
        currentUser,
        users,
    });
}));

app.post("/send-otp", isLoggedIn, asyncWrap(async (req, res) => {
    const currentUser = await User.findById(req.session.userId);
    const { receiverAcc, amount } = req.body;

    if (!currentUser) {
        req.flash("error", "User not found");
        return res.redirect("/login");
    }

    if (!receiverAcc || !amount) {
        req.flash("error", "Please fill all fields");
        return res.redirect("/transfer");
    }

    if (Number(amount) <= 0) {
        req.flash("error", "Amount must be greater than 0");
        return res.redirect("/transfer");
    }

    const receiver = await User.findOne({ accountNumber: receiverAcc });

    if (!receiver) {
        req.flash("error", "Receiver not found");
        return res.redirect("/transfer");
    }

    if (currentUser.accountNumber === receiverAcc) {
        req.flash("error", "You cannot send money to your own account");
        return res.redirect("/transfer");
    }

    const otp = generateOTP();

    otpStore[currentUser.email] = {
        otp,
        receiverAcc,
        amount: Number(amount),
        createdAt: Date.now(),
    };

    console.log("OTP:", otp);

    req.flash("success", `OTP sent successfully. Demo OTP: ${otp}`);
    res.redirect("/transfer");
}));

app.post("/verify-otp", isLoggedIn, asyncWrap(async (req, res) => {
    const currentUser = await User.findById(req.session.userId);
    const { otp } = req.body;

    if (!currentUser) {
        req.flash("error", "User not found");
        return res.redirect("/login");
    }

    const data = otpStore[currentUser.email];

    if (!data || data.otp !== otp) {
        req.flash("error", "Invalid OTP");
        return res.redirect("/transfer");
    }

    const sender = await User.findById(req.session.userId);
    const receiver = await User.findOne({ accountNumber: data.receiverAcc });

    if (!sender || !receiver) {
        req.flash("error", "User not found");
        return res.redirect("/transfer");
    }

    if (sender.balance < data.amount) {
        req.flash("error", "Insufficient balance");
        return res.redirect("/transfer");
    }

    sender.balance -= data.amount;
    receiver.balance += data.amount;

    await sender.save();
    await receiver.save();

    await Transaction.create({
        sender: sender.accountNumber,
        receiver: receiver.accountNumber,
        amount: data.amount,
    });

    const block = new Block(myChain.chain.length, Date.now(), {
        sender: sender.accountNumber,
        receiver: receiver.accountNumber,
        amount: data.amount,
    });

    myChain.addBlock(block);
    delete otpStore[currentUser.email];

    res.render("success", {
        sender: sender.fullName,
        receiver: receiver.fullName,
        amount: data.amount,
    });
}));

// TRANSACTIONS
app.get("/transactions", isLoggedIn, asyncWrap(async (req, res) => {
    const currentUser = await User.findById(req.session.userId);

    const transactions = await Transaction.find({
        $or: [
            { sender: currentUser.accountNumber },
            { receiver: currentUser.accountNumber }
        ]
    }).sort({ createdAt: -1 });

    res.render("transactions", {
        currentUser,
        transactions
    });
}));

// ADMIN
app.get("/admin", isLoggedIn, isAdmin, asyncWrap(async (req, res) => {
    const users = await User.find({});
    res.render("admin", { users });
}));

app.get("/accounts", isLoggedIn, isAdmin, asyncWrap(async (req, res) => {
    const users = await User.find({});
    res.render("accounts", { users });
}));

// ADMIN USER MANAGEMENT
app.get("/admin/users", isLoggedIn, isAdmin, asyncWrap(async (req, res) => {
    const users = await User.find({});
    res.render("admin/users", { users });
}));

app.get("/admin/users/:id/edit", isLoggedIn, isAdmin, asyncWrap(async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
        req.flash("error", "User not found");
        return res.redirect("/admin/users");
    }

    res.render("admin/editUser", { user });
}));

app.put("/admin/users/:id", isLoggedIn, isAdmin, asyncWrap(async (req, res) => {
    const { id } = req.params;
    const { fullName, email, mobile, accountNumber, balance, role, isBlocked } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
        id,
        {
            fullName,
            email,
            mobile,
            accountNumber,
            balance,
            role,
            isBlocked: isBlocked === "true"
        },
        { new: true, runValidators: true }
    );

    if (!updatedUser) {
        req.flash("error", "User not found");
        return res.redirect("/admin/users");
    }

    req.flash("success", "User updated successfully");
    res.redirect("/admin/users");
}));

app.delete("/admin/users/:id", isLoggedIn, isAdmin, asyncWrap(async (req, res) => {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
        req.flash("error", "User not found");
        return res.redirect("/admin/users");
    }

    req.flash("success", "User deleted successfully");
    res.redirect("/admin/users");
}));

// block user
app.put("/admin/users/:id/block", isLoggedIn, isAdmin, asyncWrap(async (req, res) => {
    const { id } = req.params;

    await User.findByIdAndUpdate(id, { isBlocked: true });

    req.flash("success", "User blocked successfully");
    res.redirect("/admin/users");
}));

// unblock user
app.put("/admin/users/:id/unblock", isLoggedIn, isAdmin, asyncWrap(async (req, res) => {
    const { id } = req.params;

    await User.findByIdAndUpdate(id, { isBlocked: false });

    req.flash("success", "User unblocked successfully");
    res.redirect("/admin/users");
}));

// 404
app.use((req, res) => {
    res.status(404).render("notfound");
});

// ERROR
app.use((err, req, res, next) => {
    console.error("ERROR =>", err);
    req.flash("error", "Something went wrong");
    res.redirect("/");
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});