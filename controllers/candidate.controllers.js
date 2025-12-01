import { generateJWT } from "../middlewares/jwt.middleware.js";
import { Candidate } from "../models/candidate.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const candidateList = async (req, res) => {
  try {
    const allCandidate = await Candidate.find();

    console.log(allCandidate);

    const nameCandidate = allCandidate.map((data) => data.name);

    res.status(200).json({
      status: "success",
      candidates: nameCandidate,
      count: allCandidate.length,
    });
  } catch (error) {
    console.error("candidate List controller Error:", error);
    return res.status(500).json({
      status: "error",
      message: "candidateList candidateRemove",
    });
  }
};

const candidateRegistration = async (req, res) => {
  console.log("REQ BODY => ", req.body);
  try {
    const { name, party, age } = req.body;

    const existingCandidate = await Candidate.findOne({ name, party });
    if (existingCandidate) {
      return res.status(409).json({
        status: "error",
        message: "Candidate with this name and party already exists",
      });
    }
    const newCandidate = await Candidate.create({ ...req.body });
    return res.status(201).json({
      status: "success",
      message: "Candidate created successfully",
      data: {
        id: newCandidate._id,
        name: newCandidate.name,
        party: newCandidate.party,
        age: newCandidate.age,
        voteCount: newCandidate.voteCount, // 0 initially
      },
    });
  } catch (error) {
    console.error("candidate Registration controller Error:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error in candidate Registration",
    });
  }
};

const candidateUpdate = async (req, res) => {
  console.log("REQ BODY => ", req.body);
  console.log("params => ", req.params.id);

  try {
    const candidateId = req.params.id;
    const updateCandidateData = req.body;

    const isMatchCandidate = await Candidate.findByIdAndUpdate(
      candidateId,
      updateCandidateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!isMatchCandidate) {
      res.status(404).json({
        status: "error",
        message: "Candidate not found",
      });
    }

    console.log("candidate updated");
    return res.status(201).json({
      status: "success",
      message: "successfully candidate updated",
      data: isMatchCandidate,
    });
  } catch (error) {
    console.error("candidate update controller Error:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error in candidateUpdate",
    });
  }
};

const candidateRemove = async (req, res) => {
  console.log("REQ BODY => ", req.body);
  console.log("params => ", req.params.id);

  try {
    const candidateId = req.params.id;
    const removedCandidate = await Candidate.findByIdAndDelete(candidateId);

    console.log("candidate remove");

    return res.status(201).json({
      status: "success",
      message: "successfully candidate remove",
      data: removedCandidate,
    });
  } catch (error) {
    console.error("candidate remove controller Error:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error in candidateRemove",
    });
  }
};

export {
  candidateList,
  candidateRegistration,
  candidateUpdate,
  candidateRemove,
};
