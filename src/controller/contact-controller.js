import contactService from "../service/contact-service.js";

const create = async (req, res, next) => {
  try {
    const user = req.user;
    const request = req.body;

    const result = await contactService.create(user, request);

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const get = async (req, res, next) => {
  try {
    const contactId = req.params.contactId;
    const username = req.user;

    console.log(req.user);

    const result = await contactService.get(username, contactId);

    res.status(200).json({
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const username = req.user;
    const contactId = req.params.contactId;
    const request = req.body;
    request.id = contactId;

    const result = await contactService.update(username, request);
    res.status(200).json({
      data: result,
    });
  } catch (error) {
    const username = req.user;
    const contactId = req.params.contactId;
    const request = req.body;
    request.id = contactId;

    console.log(request);

    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const username = req.user;
    const contactId = req.params.contactId;

    await contactService.remove(username, contactId);
    res.status(200).json({
      data: "OK",
    });
  } catch (error) {
    next(error);
  }
};

const search = async (req, res, next) => {
  try {
    const user = req.user;
    const request = {
      name: req.query.name,
      email: req.query.email,
      phone: req.query.phone,
      page: req.query.page,
      size: req.query.size,
    };

    const result = await contactService.search(user, request);

    res.status(200).json({
      data: result.data,
      paging: result.paging,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  create,
  get,
  update,
  remove,
  search,
};
