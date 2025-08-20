import db from "../models/index.js";
import CRUDService from "../services/CRUDService.js";

let getHomePage = async (req, res) => {
  try {
    let data = await CRUDService.getAllUsers();
    return res.render("homepage.ejs", {
      data: JSON.stringify(data),
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send("Internal Server Error");
  }
};

let getCRUD = (req, res) => {
  return res.render("crud.ejs");
};
let postCRUD = async (req, res) => {
  let message = await CRUDService.createNewUser(req.body);
  console.log(message);
  return res.send("Post CRUD from server");
};
let getFindAllCRUD = async (req, res) => {
  let data = await CRUDService.getAllUsers();
  return res.render("findAllUsers.ejs", {
    data: JSON.stringify(data),
  });
};
let getEditCRUD = async (req, res) => {
  let userId = req.query.id;
  if (userId) {
    let userData = await CRUDService.getUserInfoById(userId);
    return res.render("editCRUD.ejs", {
      user: userData,
    });
  }
  return res.send("User not found");
};

let putCRUD = async (req, res) => {
  let data = req.body;
  let message = await CRUDService.updateUserData(data);
  return res.send(message);
};
let deleteCRUD = async (req, res) => {
  let userId = req.query.id;
  if (userId) {
    await CRUDService.deleteUserById(userId);
    return res.redirect("/get-crud");
  }
  return res.send("User not found");
};
export default {
  getHomePage: getHomePage,
  getCRUD: getCRUD,
  postCRUD: postCRUD,
  getFindAllCRUD: getFindAllCRUD,
  getEditCRUD: getEditCRUD,
  putCRUD: putCRUD,
  deleteCRUD: deleteCRUD,
};
