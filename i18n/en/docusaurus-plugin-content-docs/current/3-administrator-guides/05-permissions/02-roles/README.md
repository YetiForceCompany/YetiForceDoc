---
title: Roles
description: How to create, edit, move and delete roles in YetiForce. The role tree as your company's organizational structure, assigning profiles, record owner and shared users assignment, access to related records, search and calendar settings.
keywords:
  - Roles
  - role tree
  - organizational structure
  - role hierarchy
  - record permissions
  - profiles
  - record owner
  - shared users
  - related records
  - Configuration panel
  - YetiForce
tags:
  - Roles
  - Permissions
  - Organizational structure
preview: role-1.jpg
---

The `Roles` module in YetiForce maps your company's organizational structure as a tree (hierarchy). Each user is assigned exactly one role, and the role defines which [profiles](/administrator-guides/permissions/profiles/) the user inherits permissions from, to whom they can assign records and which related data they can access.

The module is located in `Software configuration → Permissions → Roles`.

:::tip Key points

- Role = the user's place in the company structure. The number of tree levels is unlimited.
- Permissions to modules, fields and actions come from the [profiles](/administrator-guides/permissions/profiles/) assigned to the role. With several profiles, permissions add up.
- The role decides to whom a record can be assigned (`Can assign records to`) and who can be added as a shared user (`Share with users`).
- Users with a superior role can see records of users with subordinate roles.
- Deleting a role requires selecting another role to which its users will be moved.

:::

## Role tree

![Role tree in YetiForce with add and delete role buttons](role-1.jpg)

The tree presents the role hierarchy, e.g. `Board of Management` at the top, departments below it (sales, logistics, help desk), and further positions under each department. The position of a role in the tree affects permissions: a user with a superior role has access to records owned by users with subordinate roles.

:::note

Superiors' access to records of subordinate roles depends on the `PERMITTED_BY_ROLES` parameter in `config/Security.php` (enabled by default). Access to related records is controlled by the `PERMITTED_BY_RECORD_HIERARCHY` parameter.

:::

When you hover over a role, the following buttons appear:

- **Role name** – click to edit the role,
- **Add role** (⊕ icon) – creates a new role subordinate to the selected one,
- **Delete** (trash icon) – deletes the role (see [Deleting a role](#deleting-a-role)).

The root element (`Account` in the English UI) cannot be edited or deleted. You can add roles under it, and the image button lets you upload the company logo – see [How to change the YetiForce logo?](/administrator-guides/faq/how-to-change-logo/).

### Moving a role in the structure

To change the position of a role in the hierarchy, drag it and drop it on the new superior role. The role is moved together with all its subordinate roles. The `Reports to` field in the role form is read-only – the superior role can only be changed in the tree.

## How to add a new role

![New role form in YetiForce](role-add.jpg)

1. Go to `Software configuration → Permissions → Roles`.
2. Hover over the role that should be the superior one and click the ⊕ `Add role` icon.
3. Enter the role `Name`.
4. Select at least one `Profile`.
5. Set the options for record assignment, related records, search and calendar (described below).
6. Click `Save`.

An existing role is edited in the same form – click the role name in the tree.

:::tip

Prepare profiles before creating roles, and roles before adding [users](/administrator-guides/permissions/users/). Role is a required field in a user account.

:::

### Role form fields

#### Basic information and record assignment

| Field                             | Description                                                                                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                              | Role name displayed in the tree and in the user account (required).                                                                                           |
| Reports to                        | Superior role. Read-only – set by the role's position in the tree.                                                                                            |
| Organizational structure          | Company from the `Organizational structure` module the role belongs to. Relevant when the system handles several companies or branches.                       |
| Can assign records to             | Defines which users and groups can be selected in the `Assigned To` field (record owner) – globally, in all modules.                                          |
| Share with users                  | Defines which users and groups can be selected in the `Share with users` field – globally, in all modules.                                                    |
| Profile                           | One or more [profiles](/administrator-guides/permissions/profiles/) the role inherits permissions from (required). With several profiles, permissions add up. |
| Enable change of the record owner | When disabled, the user cannot change the owner – a newly created record is always assigned to the person who created it.                                     |

The `Can assign records to` and `Share with users` fields offer the following values:

| Value                                      | Who can be selected                                                                                                                                                                                                                                                    |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| All Users                                  | All active users and groups (default).                                                                                                                                                                                                                                 |
| Users having same Role or subordinate Role | Users with the same role and with subordinate roles.                                                                                                                                                                                                                   |
| Users having subordinate Role              | Only users with subordinate roles.                                                                                                                                                                                                                                     |
| Only me                                    | Only the logged-in user.                                                                                                                                                                                                                                               |
| from panel - assign records                | The list is defined separately for each module in the [Record owner assignment](/administrator-guides/permissions/record-allocation-shared/) or [Shared users assignment](/administrator-guides/permissions/record-allocation-owner/) panel. The most flexible option. |

#### Access to related records

These settings let users access data related to a record they have access to – even without direct permissions to the related records. Example: a sales representative who owns an account can see its contacts, documents, comments or invoices, even though someone else owns them.

| Field                                                                                  | Description                                                                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Should the list of records, related to the records we can access, be shared            | Whether related records are visible in lists: `Inactive` (default) – no, `Parent record` – the permission comes only from the directly related parent record, `According to hierarchy` – the permission comes from the whole hierarchy of record relations.                                  |
| Should the preview of records, related to the records we can access, be shared         | Whether the details of a related record can be opened. Values as above.                                                                                                                                                                                                                      |
| Permissions for the related records are field-based                                    | How access to the parent record is checked (multiple choice): `Assigned To`, `Share with users`, `Access permission exceptions` (rules from the [Sharing access](/administrator-guides/permissions/sharing-access/) panel), `Access to record` (full permission check of the parent record). |
| Should the edition of records (that we do not own), related to our records, be enabled | Allows editing related records when access results from the relation to another record rather than from direct permissions.                                                                                                                                                                  |

#### Search and calendar

| Field                                                                | Description                                                                                                                                                                                                                |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modules that can be searched without permission                      | Modules in which the global search also returns records the user has no permissions to. Useful e.g. to let a sales representative check whether an account already exists and avoid duplicates.                            |
| Enable advanced search                                               | Enables advanced search in the global search.                                                                                                                                                                              |
| Whether or not browsing other users' graphical calendars is possible | Scope of users whose calendars can be displayed in the graphical calendar view: `I can only see myself` (default), `I can only see myself and groups`, `I can see the users who result from the record list I can access`. |

#### Auto assign records

The `Auto assign records` option includes users of this role in the [automatic record assignment](/administrator-guides/permissions/auto-assign-records/) mechanism, which distributes records (e.g. leads or sales opportunities) evenly among employees.

## Deleting a role

![Delete role window with the target role selection](role-delete.jpg)

1. Hover over the role in the tree and click the trash icon `Delete`.
2. In the `To other Role` field, select the role to which users of the deleted role will be moved.
3. Click `Save`.

:::warning

This operation cannot be undone. Before deleting, check which users have the role and make sure the target role grants them the correct permissions.

:::

## Sample role structure

| Level | Role                 | Typical configuration                                                                                             |
| ----- | -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 1     | Board of Management  | Sees records of all subordinate roles, can assign records to all users.                                           |
| 2     | Sales Department     | Department manager – assigns records to users with the same or subordinate role.                                  |
| 3     | Sales Representative | Works on their own records, assigns records to `Only me`, has access to related records `According to hierarchy`. |

:::tip

Role names are translated if a matching translation exists in the language files. That is why the edit form may show the original name while the tree shows its translation in the user's language.

:::

## Frequently asked questions

<details>
<summary>What is the difference between a role and a profile?</summary>

A role defines the user's place in the company structure and therefore access to other people's records (hierarchy), record assignment and access to related data. A [profile](/administrator-guides/permissions/profiles/) defines which modules, fields, actions and tools the user can access. The role links the user to profiles.

</details>

<details>
<summary>Can a user have several roles?</summary>

No. A user always has one role. To combine permissions from several areas, assign several profiles to the role (permissions add up) or add the user to [groups](/administrator-guides/permissions/groups/).

</details>

<details>
<summary>How do I let a manager see their employees' records?</summary>

Place the employees' roles under the manager's role in the tree. A user with a superior role has access to records owned by users with subordinate roles.

</details>

<details>
<summary>How do I limit the list of users in the "Assigned To" field?</summary>

In the role, change the `Can assign records to` field, e.g. to `Users having same Role or subordinate Role`. If none of the values is sufficient, select `from panel - assign records` and configure the list for each module in the [Record owner assignment](/administrator-guides/permissions/record-allocation-shared/) panel.

</details>

<details>
<summary>How do I block changing the record owner?</summary>

Disable the `Enable change of the record owner` option in the role. Users with this role will not be able to change the owner – the record is assigned to the person who created it.

</details>

<details>
<summary>How do I change the superior role?</summary>

Drag the role in the tree and drop it on the new superior role. The `Reports to` field in the form is read-only.

</details>

## Related topics

- [Users](/administrator-guides/permissions/users/)
- [Profiles](/administrator-guides/permissions/profiles/)
- [Groups](/administrator-guides/permissions/groups/)
- [Sharing access](/administrator-guides/permissions/sharing-access/)
- [Record owner assignment](/administrator-guides/permissions/record-allocation-shared/)
- [Shared users assignment](/administrator-guides/permissions/record-allocation-owner/)
- [Automatic record assignment](/administrator-guides/permissions/auto-assign-records/)
