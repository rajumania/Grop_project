// init/data.js

const users = [
    { fullName: "User1", email: "user1@gmail.com", mobile: "9000000001", accountNumber: "ACC1001", password: "hashed", balance: 11000, role: "user", isBlocked: false },
    { fullName: "User2", email: "user2@gmail.com", mobile: "9000000002", accountNumber: "ACC1002", password: "hashed", balance: 12000, role: "user", isBlocked: false },
    { fullName: "User3", email: "user3@gmail.com", mobile: "9000000003", accountNumber: "ACC1003", password: "hashed", balance: 13000, role: "user", isBlocked: false },
    { fullName: "User4", email: "user4@gmail.com", mobile: "9000000004", accountNumber: "ACC1004", password: "hashed", balance: 14000, role: "user", isBlocked: false },
    { fullName: "User5", email: "user5@gmail.com", mobile: "9000000005", accountNumber: "ACC1005", password: "hashed", balance: 15000, role: "user", isBlocked: false },

    { fullName: "User6", email: "user6@gmail.com", mobile: "9000000006", accountNumber: "ACC1006", password: "hashed", balance: 16000, role: "user", isBlocked: false },
    { fullName: "User7", email: "user7@gmail.com", mobile: "9000000007", accountNumber: "ACC1007", password: "hashed", balance: 17000, role: "user", isBlocked: false },
    { fullName: "User8", email: "user8@gmail.com", mobile: "9000000008", accountNumber: "ACC1008", password: "hashed", balance: 18000, role: "user", isBlocked: false },
    { fullName: "User9", email: "user9@gmail.com", mobile: "9000000009", accountNumber: "ACC1009", password: "hashed", balance: 19000, role: "user", isBlocked: false },
    { fullName: "User10", email: "user10@gmail.com", mobile: "9000000010", accountNumber: "ACC1010", password: "hashed", balance: 20000, role: "user", isBlocked: false },

    { fullName: "User11", email: "user11@gmail.com", mobile: "9000000011", accountNumber: "ACC1011", password: "hashed", balance: 21000, role: "user", isBlocked: false },
    { fullName: "User12", email: "user12@gmail.com", mobile: "9000000012", accountNumber: "ACC1012", password: "hashed", balance: 22000, role: "user", isBlocked: false },
    { fullName: "User13", email: "user13@gmail.com", mobile: "9000000013", accountNumber: "ACC1013", password: "hashed", balance: 23000, role: "user", isBlocked: false },
    { fullName: "User14", email: "user14@gmail.com", mobile: "9000000014", accountNumber: "ACC1014", password: "hashed", balance: 24000, role: "user", isBlocked: false },
    { fullName: "User15", email: "user15@gmail.com", mobile: "9000000015", accountNumber: "ACC1015", password: "hashed", balance: 25000, role: "user", isBlocked: false },

    { fullName: "User16", email: "user16@gmail.com", mobile: "9000000016", accountNumber: "ACC1016", password: "hashed", balance: 26000, role: "user", isBlocked: false },
    { fullName: "User17", email: "user17@gmail.com", mobile: "9000000017", accountNumber: "ACC1017", password: "hashed", balance: 27000, role: "user", isBlocked: false },
    { fullName: "User18", email: "user18@gmail.com", mobile: "9000000018", accountNumber: "ACC1018", password: "hashed", balance: 28000, role: "user", isBlocked: false },
    { fullName: "User19", email: "user19@gmail.com", mobile: "9000000019", accountNumber: "ACC1019", password: "hashed", balance: 29000, role: "user", isBlocked: false },
    { fullName: "User20", email: "user20@gmail.com", mobile: "9000000020", accountNumber: "ACC1020", password: "hashed", balance: 30000, role: "user", isBlocked: false },

    { fullName: "User21", email: "user21@gmail.com", mobile: "9000000021", accountNumber: "ACC1021", password: "hashed", balance: 31000, role: "user", isBlocked: false },
    { fullName: "User22", email: "user22@gmail.com", mobile: "9000000022", accountNumber: "ACC1022", password: "hashed", balance: 32000, role: "user", isBlocked: false },
    { fullName: "User23", email: "user23@gmail.com", mobile: "9000000023", accountNumber: "ACC1023", password: "hashed", balance: 33000, role: "user", isBlocked: false },
    { fullName: "User24", email: "user24@gmail.com", mobile: "9000000024", accountNumber: "ACC1024", password: "hashed", balance: 34000, role: "user", isBlocked: false },
    { fullName: "User25", email: "user25@gmail.com", mobile: "9000000025", accountNumber: "ACC1025", password: "hashed", balance: 35000, role: "user", isBlocked: false },

    { fullName: "User26", email: "user26@gmail.com", mobile: "9000000026", accountNumber: "ACC1026", password: "hashed", balance: 36000, role: "user", isBlocked: false },
    { fullName: "User27", email: "user27@gmail.com", mobile: "9000000027", accountNumber: "ACC1027", password: "hashed", balance: 37000, role: "user", isBlocked: false },
    { fullName: "User28", email: "user28@gmail.com", mobile: "9000000028", accountNumber: "ACC1028", password: "hashed", balance: 38000, role: "user", isBlocked: false },
    { fullName: "User29", email: "user29@gmail.com", mobile: "9000000029", accountNumber: "ACC1029", password: "hashed", balance: 39000, role: "user", isBlocked: false },
    { fullName: "User30", email: "user30@gmail.com", mobile: "9000000030", accountNumber: "ACC1030", password: "hashed", balance: 40000, role: "user", isBlocked: false },

    { fullName: "User31", email: "user31@gmail.com", mobile: "9000000031", accountNumber: "ACC1031", password: "hashed", balance: 41000, role: "user", isBlocked: false },
    { fullName: "User32", email: "user32@gmail.com", mobile: "9000000032", accountNumber: "ACC1032", password: "hashed", balance: 42000, role: "user", isBlocked: false },
    { fullName: "User33", email: "user33@gmail.com", mobile: "9000000033", accountNumber: "ACC1033", password: "hashed", balance: 43000, role: "user", isBlocked: false },
    { fullName: "User34", email: "user34@gmail.com", mobile: "9000000034", accountNumber: "ACC1034", password: "hashed", balance: 44000, role: "user", isBlocked: false },
    { fullName: "User35", email: "user35@gmail.com", mobile: "9000000035", accountNumber: "ACC1035", password: "hashed", balance: 45000, role: "user", isBlocked: false },

    { fullName: "User36", email: "user36@gmail.com", mobile: "9000000036", accountNumber: "ACC1036", password: "hashed", balance: 46000, role: "user", isBlocked: false },
    { fullName: "User37", email: "user37@gmail.com", mobile: "9000000037", accountNumber: "ACC1037", password: "hashed", balance: 47000, role: "user", isBlocked: false },
    { fullName: "User38", email: "user38@gmail.com", mobile: "9000000038", accountNumber: "ACC1038", password: "hashed", balance: 48000, role: "user", isBlocked: false },
    { fullName: "User39", email: "user39@gmail.com", mobile: "9000000039", accountNumber: "ACC1039", password: "hashed", balance: 49000, role: "user", isBlocked: false },
    { fullName: "User40", email: "user40@gmail.com", mobile: "9000000040", accountNumber: "ACC1040", password: "hashed", balance: 50000, role: "user", isBlocked: false },

    { fullName: "User41", email: "user41@gmail.com", mobile: "9000000041", accountNumber: "ACC1041", password: "hashed", balance: 51000, role: "user", isBlocked: false },
    { fullName: "User42", email: "user42@gmail.com", mobile: "9000000042", accountNumber: "ACC1042", password: "hashed", balance: 52000, role: "user", isBlocked: false },
    { fullName: "User43", email: "user43@gmail.com", mobile: "9000000043", accountNumber: "ACC1043", password: "hashed", balance: 53000, role: "user", isBlocked: false },
    { fullName: "User44", email: "user44@gmail.com", mobile: "9000000044", accountNumber: "ACC1044", password: "hashed", balance: 54000, role: "user", isBlocked: false },
    { fullName: "User45", email: "user45@gmail.com", mobile: "9000000045", accountNumber: "ACC1045", password: "hashed", balance: 55000, role: "user", isBlocked: false },

    { fullName: "User46", email: "user46@gmail.com", mobile: "9000000046", accountNumber: "ACC1046", password: "hashed", balance: 56000, role: "user", isBlocked: false },
    { fullName: "User47", email: "user47@gmail.com", mobile: "9000000047", accountNumber: "ACC1047", password: "hashed", balance: 57000, role: "user", isBlocked: false },
    { fullName: "User48", email: "user48@gmail.com", mobile: "9000000048", accountNumber: "ACC1048", password: "hashed", balance: 58000, role: "user", isBlocked: false },
    { fullName: "User49", email: "user49@gmail.com", mobile: "9000000049", accountNumber: "ACC1049", password: "hashed", balance: 59000, role: "user", isBlocked: false },
    { fullName: "User50", email: "user50@gmail.com", mobile: "9000000050", accountNumber: "ACC1050", password: "hashed", balance: 60000, role: "user", isBlocked: false },

    { fullName: "User51", email: "user51@gmail.com", mobile: "9000000051", accountNumber: "ACC1051", password: "hashed", balance: 61000, role: "user", isBlocked: false },
    { fullName: "User52", email: "user52@gmail.com", mobile: "9000000052", accountNumber: "ACC1052", password: "hashed", balance: 62000, role: "user", isBlocked: false },
    { fullName: "User53", email: "user53@gmail.com", mobile: "9000000053", accountNumber: "ACC1053", password: "hashed", balance: 63000, role: "user", isBlocked: false },
    { fullName: "User54", email: "user54@gmail.com", mobile: "9000000054", accountNumber: "ACC1054", password: "hashed", balance: 64000, role: "user", isBlocked: false },
    { fullName: "User55", email: "user55@gmail.com", mobile: "9000000055", accountNumber: "ACC1055", password: "hashed", balance: 65000, role: "user", isBlocked: false },

    { fullName: "User56", email: "user56@gmail.com", mobile: "9000000056", accountNumber: "ACC1056", password: "hashed", balance: 66000, role: "user", isBlocked: false },
    { fullName: "User57", email: "user57@gmail.com", mobile: "9000000057", accountNumber: "ACC1057", password: "hashed", balance: 67000, role: "user", isBlocked: false },
    { fullName: "User58", email: "user58@gmail.com", mobile: "9000000058", accountNumber: "ACC1058", password: "hashed", balance: 68000, role: "user", isBlocked: false },
    { fullName: "User59", email: "user59@gmail.com", mobile: "9000000059", accountNumber: "ACC1059", password: "hashed", balance: 69000, role: "user", isBlocked: false },
    { fullName: "User60", email: "user60@gmail.com", mobile: "9000000060", accountNumber: "ACC1060", password: "hashed", balance: 70000, role: "user", isBlocked: false },

    { fullName: "User61", email: "user61@gmail.com", mobile: "9000000061", accountNumber: "ACC1061", password: "hashed", balance: 71000, role: "user", isBlocked: false },
    { fullName: "User62", email: "user62@gmail.com", mobile: "9000000062", accountNumber: "ACC1062", password: "hashed", balance: 72000, role: "user", isBlocked: false },
    { fullName: "User63", email: "user63@gmail.com", mobile: "9000000063", accountNumber: "ACC1063", password: "hashed", balance: 73000, role: "user", isBlocked: false },
    { fullName: "User64", email: "user64@gmail.com", mobile: "9000000064", accountNumber: "ACC1064", password: "hashed", balance: 74000, role: "user", isBlocked: false },
    { fullName: "User65", email: "user65@gmail.com", mobile: "9000000065", accountNumber: "ACC1065", password: "hashed", balance: 75000, role: "user", isBlocked: false },

    { fullName: "User66", email: "user66@gmail.com", mobile: "9000000066", accountNumber: "ACC1066", password: "hashed", balance: 76000, role: "user", isBlocked: false },
    { fullName: "User67", email: "user67@gmail.com", mobile: "9000000067", accountNumber: "ACC1067", password: "hashed", balance: 77000, role: "user", isBlocked: false },
    { fullName: "User68", email: "user68@gmail.com", mobile: "9000000068", accountNumber: "ACC1068", password: "hashed", balance: 78000, role: "user", isBlocked: false },
    { fullName: "User69", email: "user69@gmail.com", mobile: "9000000069", accountNumber: "ACC1069", password: "hashed", balance: 79000, role: "user", isBlocked: false },
    { fullName: "User70", email: "user70@gmail.com", mobile: "9000000070", accountNumber: "ACC1070", password: "hashed", balance: 80000, role: "user", isBlocked: false },

    { fullName: "User71", email: "user71@gmail.com", mobile: "9000000071", accountNumber: "ACC1071", password: "hashed", balance: 81000, role: "user", isBlocked: false },
    { fullName: "User72", email: "user72@gmail.com", mobile: "9000000072", accountNumber: "ACC1072", password: "hashed", balance: 82000, role: "user", isBlocked: false },
    { fullName: "User73", email: "user73@gmail.com", mobile: "9000000073", accountNumber: "ACC1073", password: "hashed", balance: 83000, role: "user", isBlocked: false },
    { fullName: "User74", email: "user74@gmail.com", mobile: "9000000074", accountNumber: "ACC1074", password: "hashed", balance: 84000, role: "user", isBlocked: false },
    { fullName: "User75", email: "user75@gmail.com", mobile: "9000000075", accountNumber: "ACC1075", password: "hashed", balance: 85000, role: "user", isBlocked: false },

    { fullName: "User76", email: "user76@gmail.com", mobile: "9000000076", accountNumber: "ACC1076", password: "hashed", balance: 86000, role: "user", isBlocked: false },
    { fullName: "User77", email: "user77@gmail.com", mobile: "9000000077", accountNumber: "ACC1077", password: "hashed", balance: 87000, role: "user", isBlocked: false },
    { fullName: "User78", email: "user78@gmail.com", mobile: "9000000078", accountNumber: "ACC1078", password: "hashed", balance: 88000, role: "user", isBlocked: false },
    { fullName: "User79", email: "user79@gmail.com", mobile: "9000000079", accountNumber: "ACC1079", password: "hashed", balance: 89000, role: "user", isBlocked: false },
    { fullName: "User80", email: "user80@gmail.com", mobile: "9000000080", accountNumber: "ACC1080", password: "hashed", balance: 90000, role: "user", isBlocked: false }
];

module.exports = { data: users };
