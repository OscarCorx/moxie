TODO

- [ ] Transactions
  - [ ] Use transaction tx to govern what data is returned
  - [ ] Each transaction should have a history, current, and original
    - [ ] Can walk forward / back in history
    - [ ] Can restore to original
  - [ ] Transaction granularity should govern snapshots and persistence
    - [ ] For misenplace
      - [ ] buffer_tx for user_inputs turning into actual updates
      - [ ] card_tx for collecting updates around a card (entity)
        - [ ] Navigation is restricted around the card_tx
      - [ ] change_tx are changes to the current workspace
        - [ ] Can collect change_tx as an entity pointing to all the card_tx changes
    - [ ] Transactions can become memory arenas for management purposes
- [ ] Animation
  - [ ] Add tweens
- [ ] Create queries for each face
  - [ ] Can move away from /entity/property boiler plate by having the front card simple query the property
- [ ] Create components and entities
  - [ ] Start loading with procedures remotely

- [ ] Break down render query into more precise queries
  - [ ] Learn how to break those down
  - [ ] Seperate /outline and /detail
- [ ] Use tool to design the Moxie components
  - [ ] Create "function" kind and point subscriptions to functions
    - [ ] Compile the subscriptions on load
- [ ] Create a query to compute missing /present
  - [ ] Create a workflow to allow for quick processing
  - [ ] Use modules to segregate /message from Moxie based entities
- [ ] Create better UI for creating entities
  - [ ] Iterate until it feels good
  - [ ] Create /person, /publication, /grant entities
    - [ ] Discover what it takes to map such a thing
  - [ ] Add History to dump updates and put them back into the codebase by hand

20261217
- [ ] Rename application
  - [ ] Application can have multiple processes
- [ ] Create a common process to load the components and send them to the other applications
  - [ ] Use transactions to handle this

20261216
- [ ] Create remote data transfer
  - [ ] Get render in its own application
20261215
- [x] Start designing things
  - [x] Create markdown with the design
20261214
- [ ] Break down render query into more precise queries
  - [ ] Learn how to break those down
  - [ ] Seperate /outline and /detail
  - [ ] Build out /form and /dashboard
- [ ] Add History to dump updates and put them back into the codebase by hand

20261212
- [x] Design entity creation workflow
  - [x] workout /entity/property to create new component options
20261211
- [ ] Create components and entities
  - [x] Add scroll feature to table query
20261210
- [ ] Create components and entities
  - [x] Clean up buffer design
  - [x] Clean up enter / exit logic

20261209
- [x] Design /navigation state graph with regards to quer

20261208
  - [x] Automatically create /entity/property for QoL

20261207
- [ ] Create existing schema using tool
  - [x] Convert routines to only return a single event
  - [x] Develop enter / exit nagivation
  - [x] Create system for sending data to different processes
  - [x] Create seperate process

20261206
- [x] Update query to be automatic
  - [x] Create model method for adding content to a message
  - [x] Update message within query
- [x] Create "Add Component" Logic
  - [x] Create components
  - [x] Create entities from archetypes

20261205
- [x] Rebuild archetype / schema and move to schema / field entities
- [x] Move "as" field from schema to archetype property
  - [x] Will require adjusting order of archetypes and schemas
TODO
- [ ] Convert messages to query / action / command
- [ ] Create existing schema using tool
  - [ ] Develop enter / exit nagivation
  - [ ] Create system for sending data to different processes
  - [ ] Create seperate process
  - [ ] Use tool to build the Moxie components
- [ ] Build Tests
- [ ] Build Designs
  - [ ] Should be independent of code
  - [ ] So should be possible with just /present
- [ ] Formattiing
  - [ ] Spacing on header
  - [ ] Form and Dashboard views
  - [ ] Add Form / Dashboard for default view
- [ ] Add index feature to archetype
- [ ] Things to add
  - [ ] Automatically add updates to the routine message
    - [ ] Include a component to say the message is now an event
    - [ ] Used for tests
  - [ ] Add model defaults
    - [ ] History
    - [ ] Multiples
    - [ ] Move /schema/field to an entity
    - [ ] Create all /schema and /schema/field values
  - [ ] Add /state to procedure for readability
    - [ ] Each routine is a sync execution of actions (query/command)
- [ ] Expand Views to be more dynamic
- [ ] Create Animation Editor
  - [ ] Integrate animations, procedures, and jobs
  - [ ] Create integration between multiple processes
  - [ ] Allow for editing animations in one process and viewing it in another
- [ ] Compile functions
- [ ] Sort out namespaces
  - [ ] For "source" values
  - [ ] For "procedure" values
  - [ ] For "state" values
  - [ ] For "message" values

- [ ] Build Authorization
DONE
