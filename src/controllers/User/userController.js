import comingSoonService from "../../services/userService.js";
import { sendResponse } from "../../helpers/generalResponse.js";
import { sendEmail } from "../../helpers/sendEmail.js";

export const submitLead = async (req, res) => {
  const lead = await comingSoonService.submitLead(req.body);
  return sendResponse(res, 201, true, lead, "We will notify you soon!");
};

export const listLeads = async (req, res) => {
  const leads = await comingSoonService.listLeads();
  return sendResponse(res, 200, true, leads, "Leads fetched successfully");
};
export const notifyUser = async (req, res) => {
  try {
    const { name, email, mobile, notify } = req.body;

    const newLead = await ComingSoon.create({
      name,
      email,
      mobile,
      notify,
    });

    // send welcome email
    await sendEmail({
      to: email,
      subject: "Welcome to FT Nexavvy — You're On The List!",
      html: welcomeEmailTemplate(name),
    });

    res.json({
      success: true,
      message: "You are successfully subscribed. Email has been sent!",
      data: newLead,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
