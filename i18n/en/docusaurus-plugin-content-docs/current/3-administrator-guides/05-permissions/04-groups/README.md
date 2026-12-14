---
title: Groups
description: How to create, edit and delete user groups in YetiForce. A group as record owner or shared user, group members (users, groups, roles, role and subordinates), team leader, modules and transferring records when deleting a group.
keywords:
  - Groups
  - user groups
  - teams
  - group members
  - team leader
  - record permissions
  - record owner
  - shared users
  - role and subordinates
  - Configuration panel
  - YetiForce
tags:
  - Groups
  - Permissions
preview: groups-list.jpg
---

The `Groups` module in YetiForce lets you combine users into teams (e.g. sales department, support team) and assign records to the whole team instead of a single person. A group can be selected as the record owner (`Assigned to` field) or added to the `Share with users` field – all group members then get access to the record.

The module is located in `Software configuration → Permissions → Groups`.

:::tip Key points

- Group = a team of users that can be assigned a record as its owner or shared user.
- Group members can be: users, other groups, roles, and roles together with their subordinate roles.
- Membership via a role is dynamic – a new user with that role automatically becomes a group member.
- A group can be selected only in the modules listed in the `Modules` field.
- Deleting a group requires selecting a user or group that will take over its records.

:::

## Group list

![Group list in YetiForce with column filters and edit and delete buttons](groups-list.jpg)

The list shows all groups in the system with the `Group name`, `Description`, `Team leader`, `Modules` and `Group members` columns. The fields under the column headers filter the list, and `Show … entries` sets the number of rows per page.

Available actions:

- **Add record** – opens the new group form,
- **clicking a row** – opens the group preview,
- **Edit** (pencil icon) – opens the group edit form,
- **Delete** (trash icon) – deletes the group (see [Deleting a group](#deleting-a-group)).

## How to add a new group

![New group form in YetiForce with selected modules and members](groups-add.jpg)

1. Go to `Software configuration → Permissions → Groups`.
2. Click `Add record`.
3. Enter the `Group name` and, optionally, a `Description`.
4. Optionally select a `Team leader`.
5. In the `Modules` field, select the modules in which the group should be available for record assignment.
6. In the `Group members` field, add users, groups or roles.
7. Click `Save`.

You edit an existing group in the same form – click the pencil icon on the list or the `Edit` button in the group preview.

### Group form fields

| Field         | Description                                                                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Group name    | Group name displayed e.g. in the `Assigned to` and `Share with users` fields (required, max. 100 characters).                                                 |
| Description   | Additional information about the purpose of the group, shown on the group list.                                                                               |
| Team leader   | User or group acting as the team leader (optional).                                                                                                           |
| Modules       | Modules in which the group can be selected as record owner or shared user (required). `Select all` and `Deselect all` select or clear the entire module list. |
| Group members | Users, groups and roles that belong to the group (required). Member types are described below.                                                                |

### Group member types

Members are selected from a single list, and each type has its own color:

| Type                  | Color  | Who belongs to the group                                                        |
| --------------------- | ------ | ------------------------------------------------------------------------------- |
| Users                 | red    | The selected users.                                                             |
| Groups                | blue   | All members of the selected group (groups can be nested).                       |
| Roles                 | yellow | All users with the selected [role](/administrator-guides/permissions/roles/).   |
| Role and subordinates | green  | All users with the selected role and with every role below it in the role tree. |

:::tip

Add roles to groups instead of individual users. When a new employee joins the company, just assign them the right role – group membership will be granted automatically.

:::

## Group preview

![Group preview in YetiForce with members split into users, roles, and role and subordinates](groups-detail.jpg)

The preview shows the group data and its members grouped by type. User and role names link to their records. The `Edit` button in the top right corner opens the edit form.

## How group permissions work

- **Record owner** – when a group is selected in the `Assigned to` field, all group members can see and work with the record (within the permissions of their [profiles](/administrator-guides/permissions/profiles/)).
- **Shared users** – adding a group to the `Share with users` field gives all its members access to the record without changing the owner.
- **Availability in fields** – a group can be selected only in the modules checked in the `Modules` field. The groups available to a user also depend on their role settings (`Can assign records to`, `Share with users`) and on the [Assign owner](/administrator-guides/permissions/record-allocation-shared/) and [Assign sharing users](/administrator-guides/permissions/record-allocation-owner/) configuration.
- **Sharing rules** – groups can be used in rules in the [Module access](/administrator-guides/permissions/sharing-access/) module.

:::note

A group does not grant permissions to modules, fields or actions – those come from the [profiles](/administrator-guides/permissions/profiles/) assigned to the user's role. A group only controls access to specific records.

:::

## Deleting a group

![Delete group window with selection of the new record owner](groups-delete.jpg)

1. On the group list, click the trash icon `Delete` next to the group.
2. In the `Transfer ownership To` field, select the user or another group that will take over the records of the deleted group.
3. Click `Save`.

:::warning

This operation cannot be undone. All records owned by the deleted group will be assigned to the selected user or group.

:::

## Usage examples

| Group                  | Members                                   | Use case                                                                                   |
| ---------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------ |
| Sales team             | `Sales Department` role and subordinates  | Assigning leads and sales enquiries to the whole team, from which sales reps pick them up. |
| Support team           | `Help Desk` role                          | Owner of new tickets from the portal or email until a specific person takes them over.     |
| Implementation project | Selected users from different departments | Shared user on project records – access for the team without changing the role structure.  |

## FAQ

<details>
<summary>Why doesn't the group appear in the "Assigned to" field?</summary>

Check whether the module in which you are creating the record is selected in the group's `Modules` field. Then check the `Can assign records to` setting in the user's role and the [Assign owner](/administrator-guides/permissions/record-allocation-shared/) configuration.

</details>

<details>
<summary>What is the difference between "Roles" and "Role and subordinates"?</summary>

`Roles` includes only users with the selected role. `Role and subordinates` also includes users from all roles below it in the [role tree](/administrator-guides/permissions/roles/).

</details>

<details>
<summary>Can a group belong to another group?</summary>

Yes. Select an existing group in the `Group members` field (blue color) – its members will become members of the parent group.

</details>

<details>
<summary>What happens to records after a group is deleted?</summary>

Records owned by the group are transferred to the user or group selected in the `Transfer ownership To` field.

</details>

## Related topics

- [Users](/administrator-guides/permissions/users/)
- [Roles](/administrator-guides/permissions/roles/)
- [Profiles](/administrator-guides/permissions/profiles/)
- [Module access](/administrator-guides/permissions/sharing-access/)
- [Assign owner](/administrator-guides/permissions/record-allocation-shared/)
- [Assign sharing users](/administrator-guides/permissions/record-allocation-owner/)
- [Auto assign records](/administrator-guides/permissions/auto-assign-records/)
