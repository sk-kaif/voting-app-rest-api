import { Candidate } from "../models/candidate.model.js";
import { User } from "../models/user.model.js";

const voteOfCandidate = async (req, res) => {
  console.log("Candidate ID => ", req.params.id);
  console.log("user data => ", req.user);

  const candidateId = req.params.id;
  const userId = req.user._id;

  try {
    // finding Candidate
    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.status(403).json({ message: "candidate not found" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(403).json({ message: "user not found" });
    }

    if (user.isVoted) {
      return res.status(403).json({ message: "user already voted !" });
    }

    if (user.role === "admin") {
      return res.status(403).json({ message: "admin dont allow to vote !" });
    }

    // now we update both candidate vote count and user isVoted status
    candidate.votes.push({ user: userId });
    candidate.voteCount += 1;
    await candidate.save();

    user.isVoted = true;
    await user.save();

    res.status(200).json({
      status: "success",
      message: "Vote recorded successfully",
    });
  } catch (error) {
    console.error("candidate voteOfCandidate controller Error:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error in voteOfCandidate check",
    });
  }
};

const voteCount = async (req, res) => {
  try {
    const candidatesData = await Candidate.find().sort({ voteCount: "desc" });

    const voteRecode = candidatesData.map((data) => {
      return {
        party: data.party,
        votes: data.voteCount,
      };
    });

    res.status(200).json({
      status: "success",
      message: "Vote gets of all party successfully",
      voteRecode,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Server error in voteCount check",
    });
  }
};
export { voteOfCandidate, voteCount };
