const User = require("../Models/users");
const bcrypt = require("bcryptjs");
require('dotenv').config();
const jwt = require("jsonwebtoken");


exports.register = async (req, res) => {
  try {
    const { firstname, lastname, email, password, role, dep, year ,GPA} = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email Is Already Used" });

    let code ;
    let passwordHash = ''; 

    if (role === "student") {
      if (!year) {
        return res.status(400).json({ message: "Year is required for students" });
      }
    
      const currentYear = new Date().getFullYear(); 
      let yearPrefix = (currentYear - parseInt(year)).toString(); 
    
      let lastCode = await User
        .find({ code: new RegExp(`^${yearPrefix}`) })
        .sort({ code: -1 })
        .limit(1); 
    
      let lastCodeValue = lastCode.length > 0 ? parseInt(lastCode[0].code.slice(-4)) : 0;
      const newCode = (lastCodeValue + 1).toString().padStart(4, '0');
      code = yearPrefix + newCode;
    
      passwordHash = code; 
    } else {
      if (!password) {
        return res.status(400).json({ message: "Password Is Required" });
      }
      passwordHash = await bcrypt.hash(password, 10);
    }
    

    const userData = {
      firstname,
      lastname,
      email,
      password: passwordHash,
      role
    };
    
    if (role === "student") {
      userData.year = year;
      userData.code = code;
      userData.dep = dep.toUpperCase();
      userData.GPA = GPA;
    }
    User.updateMany({ code: null }, { $unset: { code: "" } })
    console.log(userData.code)
    if (!code) {
      delete userData.code;
    }
    
    
    const newUser = new User(userData);
    
    console.log("11");
    if (role === "student" && !code) {
      return res.status(500).json({ message: "Failed to generate student code" });
    }
    
    await newUser.save();
    res.status(201).json({
      message: "User registered Successfully :)",
      data: {
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
        role: newUser.role,
        dep: newUser.dep,
        year: newUser.year,
        code: newUser.code,
        password: newUser.password,
        GPA:newUser.GPA
      },
    });
    console.log("222");

  } catch (err) {
    console.error("Register Error:", err);
      
    res.status(500).json({
      message: "Server error1",
      data: null,
    });
  }
};


exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Missing credentials" });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User Not Found" });

    if (user.role === "student") {
      if (user.code !== password) {
        return res.status(404).json({ message: "Invalid Password" });
      }
    } else {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(404).json({ message: "Invalid Password" });
      }
    }

    const token = jwt.sign(
      {
        _id: user._id,
        name: `${user.firstname} ${user.lastname}`,
        GPA: user.GPA,
        code: user.code,
        role: user.role,
        dep: user.dep,
        year: user.year,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const { password: pw, ...userData } = user._doc;

    res.status(200).json({
      message: "Login Successfully",
      token,
      data: userData,
    });
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({ message: "Server Error", data: null });
  }
};

