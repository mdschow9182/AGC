import {
  listResources,
  getResource,
  createResource,
  updateResource,
  deleteResource,
} from '../services/resource.service.js';

const handleResource = async (req, res, next, action) => {
  try {
    const { id } = req.params;
    const table = req.baseUrl.split('/').pop();
    const result = await action(table, id, req.body);

    if (result.error) {
      return res.status(400).json({ error: result.error.message });
    }

    return res.json(result.data);
  } catch (error) {
    next(error);
  }
};

export const resourceController = {
  list: async (req, res, next) => {
    try {
      const table = req.baseUrl.split('/').pop();
      const { data, error } = await listResources(table);

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      return res.json(data);
    } catch (error) {
      next(error);
    }
  },

  get: async (req, res, next) => {
    try {
      const table = req.baseUrl.split('/').pop();
      const { data, error } = await getResource(table, req.params.id);

      if (error) {
        return res.status(404).json({ error: error.message });
      }

      return res.json(data);
    } catch (error) {
      next(error);
    }
  },

  create: async (req, res, next) => {
    try {
      const table = req.baseUrl.split('/').pop();
      const { data, error } = await createResource(table, req.body);

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      return res.status(201).json(data);
    } catch (error) {
      next(error);
    }
  },

  update: async (req, res, next) => {
    try {
      const table = req.baseUrl.split('/').pop();
      const { data, error } = await updateResource(table, req.params.id, req.body);

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      return res.json(data);
    } catch (error) {
      next(error);
    }
  },

  remove: async (req, res, next) => {
    try {
      const table = req.baseUrl.split('/').pop();
      const { data, error } = await deleteResource(table, req.params.id);

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      return res.json({ deleted: true, data });
    } catch (error) {
      next(error);
    }
  },
};
