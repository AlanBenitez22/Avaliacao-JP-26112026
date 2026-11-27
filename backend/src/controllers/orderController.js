import {
  createOrder, deleteOrder, getOrder, getSummary, listOrders, updateOrder, updateStatus,
} from "../services/orderService.js";

export async function postOrder(req, res, next) {
  try {
    const order = await createOrder(req.body);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
}

export async function getOrders(req, res, next) {
  try {
    res.json(await listOrders(req.query.status));
  } catch (error) {
    next(error);
  }
}

export async function getOrderById(req, res, next) {
  try {
    res.json(await getOrder(req.params.id));
  } catch (error) {
    next(error);
  }
}

export async function putOrder(req, res, next) {
  try {
    res.json(await updateOrder(req.params.id, req.body));
  } catch (error) {
    next(error);
  }
}

export async function patchOrderStatus(req, res, next) {
  try {
    res.json(await updateStatus(req.params.id, req.body.status));
  } catch (error) {
    next(error);
  }
}

export async function deleteOrderById(req, res, next) {
  try {
    await deleteOrder(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

export async function getOrdersSummary(req, res, next) {
  try {
    res.json(await getSummary());
  } catch (error) {
    next(error);
  }
}
