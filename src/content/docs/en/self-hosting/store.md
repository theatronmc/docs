---
title: Buy from the Theatron store
description: Set the store address, link a workspace to Theatron, then buy, install and update items and bundles, and see what refunds, withdrawals and disconnecting do.
verifiedAgainst: 9921c9ee1
sidebar:
  order: 6
---

A self-hosted Studio can buy items and bundles from the Theatron store and install them in a workspace. This page is for the administrators who set that up.

**Proposed.** The store is not released yet. This page follows Core revision 9921c9ee1. The behavior can still change.

## Turn the store on or off

The engine reads the store address from `COMMUNITY_STORE_URL` when it starts.

- No release image sets it. `bun run dev` uses the Theatron store address, `https://engine.theatronmc.com`, by default, so the store is on in a local checkout.
- To use another store with `bun run dev`, define `COMMUNITY_STORE_URL` in your shell before you run it.
- An empty value (`COMMUNITY_STORE_URL=`) turns the store off, in `bun run dev` too. Studio then shows **This engine has no store** and everything else works as before.
- For any other deployment, set `COMMUNITY_STORE_URL` in the engine's environment. Without it the store is off.
- The value must be an origin with no path. In production it must use HTTPS.

The engine asks the store only when someone opens the **Store** page. A browsing request has eight seconds and a file download has 60 seconds. Nothing is retried. Browsing needs no account and no link.

## Link a workspace

Buying needs a link between the workspace and a paying workspace on Theatron. Only workspace administrators can link. Members see prices, and the page tells them that an administrator can connect.

1. Open **Store** in Studio and select **Connect to Theatron**.
2. Studio opens Theatron's approval page in your browser. Sign in to your Theatron account.
3. Check that the page shows Studio's address, the one you are using. Approve only if you selected **Connect to Theatron** on that address a moment ago.
4. Pick the workspace that pays. The picker appears only when you can buy for more than one workspace.
5. Approve. Theatron sends your browser back to Studio, and Studio shows **Connected to** followed by the workspace name.

While you wait, Studio shows **Waiting for approval** with **Continue in Theatron** and **Cancel request**. While an administrator has the **Store** page open in a tab that is in view, Studio checks for the approval by itself. A request expires after 10 minutes, and Studio then says to connect again.

If you have to sign in to Studio on the way back, the approval is not lost: Studio keeps the approval code in that browser tab. It is lost if you finish in a different tab or close the tab. Studio then says that the approval didn't reach this tab and offers **Cancel request** and **Start again**.

Theatron refuses to send your browser back to a Studio address that uses plain HTTP unless it is a loopback address. Studio's address is the value of `COMMUNITY_PANEL_ORIGIN`. The credential Theatron issues is limited to one workspace and to buying. Studio never receives it, and the engine keeps it encrypted in its database. Theatron never calls your engine.

## Buy

Open a product in the **Store** and select **Buy**. Only administrators of a linked workspace see it. An administrator of a workspace that is not linked sees **Connect to Theatron** instead. Members of a linked workspace see **Only administrators can buy.** Members of a workspace that is not linked see **Ask an administrator to connect this workspace.**

- The shelf lists items and bundles only. A bundle appears only when everything in it is an item.
- Prices are in euros and are one-time prices.
- You pay on Theatron's own page, at `app.theatronmc.com`. Studio never asks for a payment detail.
- Sign in with an account that may buy for the workspace, tick the withdrawal waiver checkbox, then pay.

Studio shows the result when your browser returns: **Confirming the payment…**, **Purchase complete**, **Payment failed**, **Purchase refunded**, **Checkout expired** or **Purchase not found**. When the purchase is paid but could not be installed, Studio shows **Paid, not installed** with **Try again**. A purchase counts only after Theatron's payment provider confirms the payment.

### Withdrawal after a purchase

EU buyers have 14 days from payment to withdraw. For a self-hosted purchase that right ends when your engine first downloads the content, which is why the checkout asks you to tick the waiver. When an administrator returns from checkout, Studio installs the purchase at once, so the right usually ends at that moment.

## Install

An administrator installs what the workspace bought. When an administrator returns from checkout, Studio installs every owned item that is not installed yet, without a click. To install later, or after a failure, select **Install** on the product. The engine downloads a signed manifest from Theatron, checks it and every file against the keys Theatron publishes, and installs the item only if everything passes. A bundle installs the items it held when it was bought.

The installed item appears among the workspace's [items](/en/creating-worlds/items/). It keeps working offline and when the workspace is disconnected. Installing twice changes nothing.

Members cannot install. They see **Owned** on an item that is not installed yet, with **An administrator installs it.**, and **Installed** once it is.

When an install fails, Studio shows **Install failed** and installs nothing. Studio shows the reason in one line, for example that the download didn't pass verification, that the content needs a newer Studio, or that the download didn't finish. Select **Try again**.

## Update

When Theatron publishes a newer version of an installed item, Studio shows **Update available**. Nothing updates by itself. An administrator selects **Update to version** followed by the version number, one product at a time.

- The new version goes through the same checks as an install.
- A failed update keeps the installed version. Studio shows **Update failed**. Administrators also see which version is still installed. Members see **An administrator can update it to version** followed by the version number.
- An update is written whole or not at all.
- An update keeps the name your workspace gave the item and the edits it made to editable fields, including an edit saved while the update runs.
- If someone keeps editing the item while it updates, Studio shows **Someone edited this item during the update. Try again.**, followed by the version that is still installed. Try again once the editing stops.

## Storage after updates

An update can drop files the older version used, such as textures and models. Those files stay in the workspace's storage. Nothing deletes them.

## Refunds and withdrawals

Studio learns about a refund the next time it checks the store for this workspace's purchases.

- A refunded item stays installed and keeps working, offline too. It gets no updates and can't be installed again.
- Studio shows **Refunded** and keeps **Buy** available, unless a withdrawal is pending or Theatron refused the connection. Buying the item again lifts the refund and brings its updates back.
- An archived copy of a refunded item can be restored, because installed copies stay among the workspace's items.

A withdrawal is not a refund until Theatron settles it. While a withdrawal is pending, Studio shows **Withdrawal pending** and no **Buy**. The purchase still stands, so the item stays owned. Nothing is installed or updated until Theatron settles the request, and an installed copy keeps working.

## Already owned

A workspace can't buy a product it already owns. Studio shows **This workspace already owns this product.** as a notification, and Theatron refuses a second purchase too. Owning some of a bundle's items does not block buying the bundle. Owning the bundle itself does.

## Disconnect and relink

Select **Disconnect** and confirm to stop buying from Theatron. Theatron revokes the credential and the engine deletes it, and what you installed stays.

If Theatron can't be reached, the engine still disconnects locally. Studio then shows a notification: **Disconnected here only: Theatron couldn't be reached. Connect again to replace the old connection.** Until then the credential stays valid at Theatron: connect the same workspace again from the same engine and the same Studio address, and the new connection replaces the earlier credential and revokes it.

While the workspace is not connected, Studio says **Installed items keep working. Connect to update them.** If Theatron refuses the connection, Studio says **Theatron refused this connection. Disconnect, then connect again.**

If you connect the engine to a different Theatron workspace, what is installed stays. The new workspace owns none of it, so those items get no updates. The engine doesn't learn about refunds from the old workspace.

## When the store is unreachable

Studio says **Couldn't reach Theatron.** The rest of Studio keeps working, and installed items keep working. Installing and updating wait until the store answers again. If the store answers in a way this version of Studio can't read, update Studio.

## Rotate the JWT key

The engine seals the store credential with a key derived from its JWT private key. If you replace that private key, the engine can no longer read the saved link, but Studio still shows the workspace as connected. When the engine next uses the link, the library reports the connection as refused and Studio says **Theatron refused this connection. Disconnect, then connect again.**

Select **Disconnect**, then connect again as an administrator. The engine can't read the old credential, so it can't reach Theatron to revoke it, and Studio shows a notification, **Disconnected here only: Theatron couldn't be reached. Connect again to replace the old connection.** Connecting the same workspace again from the same engine and the same Studio address replaces the old credential and revokes it.

## Next

- [Local services](/en/self-hosting/configuration/) lists the ports and the command that starts each service.
- [Custom items](/en/creating-worlds/items/) shows how to edit an item once it is installed.
