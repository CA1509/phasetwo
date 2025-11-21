/*
  UndoManager - simple single-step undo utility
  - Keeps a stack of actions (pushAction)
  - undo() reverts only the most recent action
  - clear() empties the stack

  Action shape:
    {
      id: 'optional-id',
      undo: () => { ... }, // function that reverts the action
      meta: { ... } // optional metadata
    }

  Usage:
    const manager = new UndoManager();
  // push an action with an undo function
  manager.pushAction({ undo: () => { console.log('revert'); } });
    manager.undo();
*/

export class UndoManager {
  constructor(limit = 50) {
    this.stack = [];
    this.limit = Math.max(1, limit);
  }

  // push an action with an undo() function
  pushAction(action) {
    if (!action || typeof action.undo !== 'function') {
      throw new Error('Action must be an object with an undo() function');
    }
    this.stack.push(action);
    if (this.stack.length > this.limit) this.stack.shift();
  }

  // undo the most recent action
  undo() {
    if (this.stack.length === 0) return false;
    const action = this.stack.pop();
    try {
      action.undo();
      return true;
    } catch (err) {
      console.error('Undo failed:', err);
      return false;
    }
  }

  // peek at the next undoable action
  peek() {
    return this.stack.length ? this.stack[this.stack.length - 1] : null;
  }

  // clear all saved actions
  clear() {
    this.stack.length = 0;
  }

  // number of actions stored
  size() {
    return this.stack.length;
  }
}

export default UndoManager;
