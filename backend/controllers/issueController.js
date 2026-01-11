const Issue = require("../models/issue");

exports.reportIssue = async (req, res) => {
  try {
    //console.log("User in request:", req.user);
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });

    const { name,contact,flatNo, issueCategory, location, description, date, urgency } = req.body;
    //const issueImage = req.file ? req.file.filename : null;

    const newIssue = new Issue({
      userId: req.user._id,
      name,
      contact,
      email:req.user.email,
      flatNo,
      issueCategory,
      location,
      description,
      date,
      urgency,
      //issueImage,
    });

    if (req.file) {
      newIssue.issueImage = req.file.path;
    }

    await newIssue.save();
    res.status(201).json({ message: "Issue reported successfully!" });
  } catch (error) {
    console.error("Error reporting issue:", error);  // Log the error
    res.status(500).json({ error: error.message || "Failed to report issue" });
  }
};

exports.getIssue = async(req,res)=>{
  try{
    const issues = await Issue.find();
      //res.status(200).json(issues);
    
      const updatedIssues = issues.map(issue => ({
        ...issue.toObject(),
        issueImage: issue.issueImage?.replace(/^uploads[\/\\]/, "") || "", 
      }));
      res.status(200).json(updatedIssues);
      
  }
  catch(error)
  {
    res.status(500).json({ message: "Failed to fetch issues", error: error.message });
  }
}

exports.changeStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const updatedIssue = await Issue.findByIdAndUpdate(
      id,
      { issueStatus: status },
      { new: true }
    );

    if (!updatedIssue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    res.status(200).json(updatedIssue);
  } catch (error) {
    console.error("Error updating issue status:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

exports.getIssueStatus = async (req, res) => {
  const { userId } = req.query;
  try {
    const issues = await Issue.find({ userId }); // Assuming 'userId' field in the Issue schema
    res.json(issues);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
}

