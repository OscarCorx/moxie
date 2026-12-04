/entity
- access
/component
- data
/archetype
- entity structure
- access, index, and authorization
/schema
- component structure
- common data level settings
  - anonomization, loading
/message
- entity
- exchange between routines
/content
- component
- data between routines
/routine
- logic that reads in a message header and returns a message header
- message type, run, target entity
/procedure
- routines connected with subscriptions
/run
- specific procedure instance
/action
- /query
  - read model
  - write message
- /system
  - read message
  - write message
- /command
  - read message
  - write model
- /event
  - trigger subscription
/expectation
- list of propositions
/assumption
- given statements
- existing expectations that must be passed
/prescriptions
- mocks for external calls
- turns into external testing
/proposal
- when statement
/assertion
- them statement
/role
- authorization at archetype level
/relation
- authorization at entity level
/permission
- access to a component
- includes attribute filters



/module
- Namespace
- Mostly reusable
/project
- Top level module
/application
- Moxie Project
/product
- Shadow Project
