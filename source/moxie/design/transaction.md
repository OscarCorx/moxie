Make sure to account for clearing

Create
- Success
  - Given parent tx exists
  - When child tx has parent tx
  - Then Child tx is created

- Fail
  - Given parent tx does not exist
  - When child tx has parent tx
  - Then Child tx is not created and error message

Change
- Initial
  - When tx updates
  - Then tx returns value
- Update
  - Given tx update
  - When tx updates
  - Then tx returns new value

Revert
- Initial
  - Given parent tx update
  - Given child tx update
  - When tx reverts
  - Then tx is destroyed and parent tx remains unchanged

Resolve
- Initial
  - Given parent tx update
  - Given child tx update
  - When tx resolves
  - Then tx is destroyed and parent tx updates

Undo
- Initial
  - Given tx update
  - Given tx updates
  - When tx undo
  - Then tx returns original update
- Redo
  - Given tx update
  - Given tx updates
  - Given tx undo
  - When tx redo
  - Then tx returns to second update
- Overwrite
  - Given tx update
  - Given tx updates
  - Given tx undo
  - Given tx change
  - When tx redo
  - Then tx retunrs latest change

Rollforward
- Initial
  - Given tx change
  - Given tx change
  - When tx rollforward
  - Then tx returns original change

History
- Initial
  - Given tx change
  - Given tx change
  - When requested history
  - Then returns all transactions

Snapshot
Restore
Merge
