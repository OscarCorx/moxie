Workflow
- [DESIGN] the state machine
  - Each event / state triggers a set of messages
  - Each message results in a single event
    - Each message has multiple possible events
- Determine the component to be collected by each message
  - Use a form to define the data to be collected
- [SPECIFY] the data and states of the workflow
- [EXECUTE] the messages into event logic

Procedure
- Create a transaction based on event listener
  - User action, socket data
Message
 - Action
  - Routine Call
 - Reaction
  - Event or Error
- Subscription
  - Convert a reaction into an action
- Each routine has a run with a dedicated transaction
  - Each routine reads the transaction and updates it in process
- Routines can be reused
  - Can add /state to reference a routine more than once in a procedure
  - Can add /stack to use recursion
    - Should be able to remove any recursion from code
  -
