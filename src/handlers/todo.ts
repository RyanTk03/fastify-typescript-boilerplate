import { defineHandlers } from '../helpers/handlersUtils';

const todoHandlers = defineHandlers({
  new: async (req, res) => {
    res.send('added');
  },

  get: async (req, res) => {
    res.send([]);
  },

  update: (req, res) => {
    res.send('updated');
  },
});

export default todoHandlers;
