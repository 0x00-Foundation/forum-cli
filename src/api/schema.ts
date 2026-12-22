export type paths = {
    "/{kind}/{id}/comments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One page of a comment section */
        get: operations["getByKindByIdComments"];
        put?: never;
        /** Comment, or reply to a comment */
        post: operations["postByKindByIdComments"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{kind}/{id}/sources": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Where each write of a post came from; moderators only */
        get: operations["getByKindByIdSources"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/announcements": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The site announcements */
        get: operations["getAnnouncements"];
        put?: never;
        /** Post an announcement */
        post: operations["postAnnouncements"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/announcements/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete an announcement */
        delete: operations["deleteAnnouncementsById"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/articles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One page of articles */
        get: operations["getArticles"];
        put?: never;
        /** Write an article, published or as a draft */
        post: operations["postArticles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/articles/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** An article with its series and boards */
        get: operations["getArticlesById"];
        put?: never;
        post?: never;
        /** Delete an article */
        delete: operations["deleteArticlesById"];
        options?: never;
        head?: never;
        /** Edit an article */
        patch: operations["patchArticlesById"];
        trace?: never;
    };
    "/articles/{id}/boards/{board}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Publish an article in a board */
        put: operations["putArticlesByIdBoardsByBoard"];
        post?: never;
        /** Take an article out of a board */
        delete: operations["deleteArticlesByIdBoardsByBoard"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/articles/{id}/boards/{board}/pin": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Pin an article in a board, or unpin it */
        post: operations["postArticlesByIdBoardsByBoardPin"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/articles/{id}/featured": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Feature an article, or stop featuring it */
        post: operations["postArticlesByIdFeatured"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/articles/{id}/lock": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Lock or unlock the comments of an article */
        post: operations["postArticlesByIdLock"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Whether this browser session confirmed it is you recently, and the ways it can */
        get: operations["getAuthConfirm"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/confirm/code": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Email a code to confirm it is you; for accounts without two-factor sign-in */
        post: operations["postAuthConfirmCode"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/confirm/email": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Confirm it is you with the emailed code */
        post: operations["postAuthConfirmEmail"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/confirm/totp": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Confirm it is you with an authenticator or recovery code */
        post: operations["postAuthConfirmTotp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Sign out of this session */
        post: operations["postAuthLogout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/boards": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Every board */
        get: operations["getBoards"];
        put?: never;
        /** Create a board */
        post: operations["postBoards"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/boards/{board}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** A board with its projects and topics */
        get: operations["getBoardsByBoard"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Edit a board; changing its owner policies is for administrators */
        patch: operations["patchBoardsByBoard"];
        trace?: never;
    };
    "/boards/{board}/{space}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete a project */
        delete: operations["deleteBoardsByBoardBySpace"];
        options?: never;
        head?: never;
        /** Edit a project */
        patch: operations["patchBoardsByBoardBySpace"];
        trace?: never;
    };
    "/boards/{board}/access": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Groups, bindings and members of the site or of a board */
        get: operations["getBoardsByBoardAccess"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/boards/{board}/groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create a group */
        post: operations["postBoardsByBoardGroups"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/boards/{board}/groups/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete a group */
        delete: operations["deleteBoardsByBoardGroupsById"];
        options?: never;
        head?: never;
        /** Rename or describe a group */
        patch: operations["patchBoardsByBoardGroupsById"];
        trace?: never;
    };
    "/boards/{board}/groups/{id}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add a member to a group */
        post: operations["postBoardsByBoardGroupsByIdMembers"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/boards/{board}/groups/{id}/members/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove a member from a group */
        delete: operations["deleteBoardsByBoardGroupsByIdMembersByName"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/boards/{board}/groups/{id}/policies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Bind a policy to a group at a resource */
        post: operations["postBoardsByBoardGroupsByIdPolicies"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/boards/{board}/groups/{id}/policies/{binding}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove a policy binding from a group */
        delete: operations["deleteBoardsByBoardGroupsByIdPoliciesByBinding"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/boards/{board}/topics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Choose the topics of a board */
        put: operations["putBoardsByBoardTopics"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cli/approve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Approve a device sign-in; needs a recent sign-in */
        post: operations["postCliApprove"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cli/deny": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Deny a device sign-in; the CLI then gets denied instead of waiting */
        post: operations["postCliDeny"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cli/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Start a device sign-in that asks for scopes (every member scope by default) */
        post: operations["postCliLogin"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cli/request": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The client and scopes of a waiting device sign-in */
        get: operations["getCliRequest"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cli/token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Trade an approved device code for an access token */
        post: operations["postCliToken"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/comments/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Where a comment is, and its text */
        get: operations["getCommentsById"];
        put?: never;
        post?: never;
        /** Delete a comment */
        delete: operations["deleteCommentsById"];
        options?: never;
        head?: never;
        /** Edit a comment */
        patch: operations["patchCommentsById"];
        trace?: never;
    };
    "/drafts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The member unpublished articles and draft RFCs */
        get: operations["getDrafts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The member notifications */
        get: operations["getNotifications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notifications/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Mark one notification, or all of them, read */
        post: operations["postNotificationsRead"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/revisions/{id}/restore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restore an earlier version */
        post: operations["postRevisionsByIdRestore"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/rfcs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One page of RFCs */
        get: operations["getRfcs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/rfcs/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** An RFC with its history */
        get: operations["getRfcsById"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/rfcs/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Move an RFC to another status, with a note */
        patch: operations["patchRfcsByIdStatus"];
        trace?: never;
    };
    "/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Search the site */
        get: operations["getSearch"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/security/devices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The member signed-in devices, the CLI included */
        get: operations["getSecurityDevices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/security/devices/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Sign a device out */
        delete: operations["deleteSecurityDevicesById"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/session": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The signed-in member, if any */
        get: operations["getSession"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Choose the member name */
        patch: operations["patchSession"];
        trace?: never;
    };
    "/site/access": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Groups, bindings and members of the site or of a board */
        get: operations["getSiteAccess"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/site/groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create a group */
        post: operations["postSiteGroups"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/site/groups/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete a group */
        delete: operations["deleteSiteGroupsById"];
        options?: never;
        head?: never;
        /** Rename or describe a group */
        patch: operations["patchSiteGroupsById"];
        trace?: never;
    };
    "/site/groups/{id}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add a member to a group */
        post: operations["postSiteGroupsByIdMembers"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/site/groups/{id}/members/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove a member from a group */
        delete: operations["deleteSiteGroupsByIdMembersByName"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/site/groups/{id}/policies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Bind a policy to a group at a resource */
        post: operations["postSiteGroupsByIdPolicies"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/site/groups/{id}/policies/{binding}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove a policy binding from a group */
        delete: operations["deleteSiteGroupsByIdPoliciesByBinding"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sources/{id}/revoke": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Revoke the access token that made a recorded write; moderators only */
        post: operations["postSourcesByIdRevoke"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/suggest": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** A few results of each kind while typing */
        get: operations["getSuggest"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/threads": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One page of threads */
        get: operations["getThreads"];
        put?: never;
        /** Start a thread */
        post: operations["postThreads"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/threads/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** A thread with what the viewer may do there */
        get: operations["getThreadsById"];
        put?: never;
        post?: never;
        /** Delete a thread */
        delete: operations["deleteThreadsById"];
        options?: never;
        head?: never;
        /** Edit a thread */
        patch: operations["patchThreadsById"];
        trace?: never;
    };
    "/threads/{id}/accepted": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Accept an answer to a question, or take it back */
        post: operations["postThreadsByIdAccepted"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/threads/{id}/moderate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Pin, lock or delete a thread as a moderator */
        post: operations["postThreadsByIdModerate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/tickets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The member tickets, or the queue for staff */
        get: operations["getTickets"];
        put?: never;
        /** Open a support ticket */
        post: operations["postTickets"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/tickets/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** A ticket with its messages */
        get: operations["getTicketsById"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Change the status or assignee of a ticket */
        patch: operations["patchTicketsById"];
        trace?: never;
    };
    "/tickets/{id}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reply to a ticket */
        post: operations["postTicketsByIdMessages"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The access token making this request: its scopes, expiry and last use, never its secret */
        get: operations["getToken"];
        put?: never;
        post?: never;
        /** Revoke the access token making this request */
        delete: operations["deleteToken"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/token-reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Report a leaked access token: it is revoked at once and its owner told; the answer is always the same */
        post: operations["postTokenReports"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/tokens": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Your live access tokens */
        get: operations["getTokens"];
        put?: never;
        /** Create an access token, shown once; needs a recent sign-in */
        post: operations["postTokens"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/tokens/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Revoke one of your access tokens */
        delete: operations["deleteTokensById"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/topics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Every topic with its counts */
        get: operations["getTopics"];
        put?: never;
        /** Create a topic */
        post: operations["postTopics"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/topics/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** A topic with its boards, articles and threads */
        get: operations["getTopicsBySlug"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Rename or describe a topic */
        patch: operations["patchTopicsBySlug"];
        trace?: never;
    };
    "/uploads": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Upload an image; the body is the file */
        post: operations["postUploads"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** A member profile */
        get: operations["getUsersByName"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
};
export type webhooks = Record<string, never>;
export type components = {
    schemas: {
        Access: {
            groups: components["schemas"]["GroupView"][];
            scope: string;
            spaces: {
                id: number;
                name: string;
                slug: string;
            }[];
        };
        AccessToken: {
            client: string;
            created_at: number;
            expires_at: number;
            fixed_expiry: boolean;
            id: number;
            last_used_at: number;
            name: string;
            scopes: ("read" | "post" | "comment" | "upload" | "notifications" | "moderate" | "admin")[];
        };
        AccessTokenInfo: {
            client: string;
            created_at: number;
            expires_at: number;
            fixed_expiry: boolean;
            id: number;
            last_used_at: number;
            name: string;
            scopes: ("read" | "post" | "comment" | "upload" | "notifications" | "moderate" | "admin")[];
            staff: boolean;
        };
        Announcement: {
            author: string | null;
            created_at: number;
            html: string;
            id: number;
            title: string;
        };
        Announcements: {
            rows: components["schemas"]["Announcement"][];
        };
        Article: {
            article: {
                author: string | null;
                author_avatar: string | null;
                body: string;
                comment_count: number;
                cover: string | null;
                created_at: number;
                featured_at: number | null;
                html: string;
                id: number;
                locked: number;
                pinned?: number;
                project: string | null;
                published: number;
                published_at: number | null;
                series: string | null;
                series_id: number | null;
                series_order: number | null;
                summary: string;
                title: string;
                toc: components["schemas"]["OutlineEntry"][];
                topics: components["schemas"]["TopicRef"][];
                updated_at: number;
                user_id: number;
            };
            author: components["schemas"]["Creator"];
            boards: {
                name: string;
                pinned: number;
                slug: string;
            }[];
            canEdit: boolean;
            canFeature: boolean;
            parts: components["schemas"]["SeriesPart"][];
            publishable: {
                name: string;
                slug: string;
            }[];
            rights: components["schemas"]["CommentRights"];
            seriesWatch: ("watching" | "tracking" | "muted") | null;
            signals: components["schemas"]["Signals"];
            watch: ("watching" | "tracking" | "muted") | null;
        };
        ArticleRow: {
            author: string | null;
            author_avatar: string | null;
            comment_count: number;
            cover: string | null;
            created_at: number;
            featured_at: number | null;
            id: number;
            locked: number;
            pinned?: number;
            project: string | null;
            published: number;
            published_at: number | null;
            series: string | null;
            series_id: number | null;
            series_order: number | null;
            summary: string;
            title: string;
            topics: components["schemas"]["TopicRef"][];
            updated_at: number;
            user_id: number;
        };
        Articles: {
            more: boolean;
            rows: components["schemas"]["ArticleRow"][];
        };
        Binding: {
            /** @description For a staff-scoped access token: the only actions this grant still allows. */
            actions?: string[];
            id: number;
            policy: string;
            resource: string;
        };
        Board: {
            article_count: number;
            cover: string | null;
            description: string;
            id: number;
            /** @enum {number} */
            kind: 0 | 2;
            name: string;
            owner_policies: string[];
            position: number;
            slug: string;
            space_count: number;
            thread_count: number;
        };
        BoardPage: {
            board: {
                article_count: number;
                cover: string | null;
                description: string;
                id: number;
                intro: string;
                intro_html: string;
                /** @enum {number} */
                kind: 0 | 2;
                name: string;
                owner_policies: string[];
                position: number;
                slug: string;
                space_count: number;
                thread_count: number;
            };
            spaces: components["schemas"]["Space"][];
            topics: components["schemas"]["TopicRef"][];
        };
        CliLogin: {
            device_code: string;
            expires_in: number;
            interval: number;
            user_code: string;
            verify_url: string;
        };
        CliRequest: {
            client: string;
            scopes: ("read" | "post" | "comment" | "upload" | "notifications" | "moderate" | "admin")[];
        };
        CliToken: {
            githubEnabled: boolean;
            token: string;
            turnstileSiteKey: string;
            user: components["schemas"]["User"] | null;
        };
        CommentLocation: {
            body: string;
            page: number;
            root_id: number;
            slug: string | null;
            target_id: number;
            /** @enum {number} */
            target_kind: 0 | 1 | 2 | 3;
            title: string;
            user_id: number;
        };
        CommentRights: {
            comment: boolean;
            editAny: boolean;
            maxDepth: number | null;
            moderate: boolean;
        };
        Comments: {
            /** @enum {string} */
            order: "top" | "oldest" | "newest";
            page: number;
            rows: components["schemas"]["CommentThread"][];
            total: number;
        };
        CommentThread: {
            author: string | null;
            author_avatar: string | null;
            /** @enum {number} */
            author_role: 0 | 1 | 2;
            created_at: number;
            deleted: number;
            depth: number;
            edited_at: number | null;
            html: string;
            id: number;
            maintainer?: boolean;
            parent_id: number | null;
            replies: components["schemas"]["RenderedComment"][];
            reply_count: number;
            reply_to_name: string | null;
            root_id: number | null;
            signals?: components["schemas"]["Signals"];
            target_id: number;
            /** @enum {number} */
            target_kind: 0 | 1 | 2 | 3;
            user_id: number;
        };
        Confirmation: {
            email: string | null;
            github: string | null;
            passkey: boolean;
            recent: boolean;
            totp: boolean;
            until: number | null;
        };
        Created: {
            id: number;
        };
        Creator: {
            bio: string;
            maintainer: string[];
            website: string | null;
        };
        Device: {
            /** @enum {number} */
            client: 0 | 1;
            created_at: number;
            current: number;
            expires_at: number;
            id: number;
            last_used_at: number;
            user_agent: string | null;
        };
        Drafts: {
            articles: components["schemas"]["ArticleRow"][];
            rfcs: components["schemas"]["RfcRow"][];
        };
        Error: {
            /** @enum {string} */
            error: "email" | "captcha" | "tooSoon" | "tooMany" | "sendFailed" | "code" | "banned" | "github" | "githubState" | "githubEmail" | "githubTaken" | "passkey" | "secondFactor" | "secondFactorExpired" | "name" | "nameTaken" | "title" | "body" | "board" | "slug" | "slugTaken" | "spaceName" | "summary" | "url" | "noSuchUser" | "lastOwner" | "locked" | "rate" | "notFound" | "auth" | "forbidden" | "origin" | "network" | "draft" | "image" | "topics" | "articleBody" | "conflict" | "pending" | "policy" | "resource" | "builtin" | "path" | "depth" | "links" | "tokenName" | "scopes" | "expiry" | "scope" | "reauth" | "denied";
        };
        Featured: {
            featured_at: number | null;
        };
        GroupView: {
            bindings: components["schemas"]["Binding"][];
            board_id: number | null;
            builtin: string | null;
            description: string;
            id: number;
            members: {
                avatar_url: string | null;
                name: string;
            }[];
            name: string;
            scope: string;
            space_id: number | null;
            space_name: string | null;
            space_slug: string | null;
        };
        NewAccessToken: {
            item: components["schemas"]["AccessToken"];
            token: string;
        };
        Notice: {
            actor: string | null;
            actor_avatar: string | null;
            comment_id: number | null;
            count: number;
            detail: string;
            id: number;
            path: string;
            read: boolean;
            target_id: number;
            /** @enum {number} */
            target_kind: 0 | 1 | 2 | 3 | 5;
            title: string;
            /** @enum {string} */
            type: "reply" | "mention" | "accepted" | "rfc" | "ticket" | "post" | "upvote";
            updated_at: number;
        };
        Notifications: {
            /** @enum {string} */
            filter: "all" | "unread" | "mentions";
            more: boolean;
            rows: components["schemas"]["Notice"][];
            unread: number;
        };
        Ok: {
            /** @constant */
            ok: true;
        };
        OutlineEntry: {
            depth: 2 | 3;
            id: string;
            text: string;
        };
        PinnedWork: {
            id: number;
            /** @enum {string} */
            kind: "article" | "series" | "thread";
            title: string;
        };
        Profile: {
            articles: components["schemas"]["ArticleRow"][];
            comments: {
                created_at: number;
                id: number;
                target_id: number;
                /** @enum {number} */
                target_kind: 0 | 1 | 2 | 3;
                title: string;
            }[];
            creator: components["schemas"]["Creator"];
            pins: components["schemas"]["PinnedWork"][];
            projects: {
                board_slug: string;
                name: string;
                slug: string;
                summary: string;
            }[];
            subscribed: boolean;
            threads: components["schemas"]["ThreadRow"][];
            user: components["schemas"]["PublicUser"];
        };
        PublicUser: {
            avatar_url: string | null;
            created_at: number;
            github_login?: string | null;
            name: string;
            /** @enum {number} */
            role: 0 | 1 | 2;
        };
        RenderedComment: {
            author: string | null;
            author_avatar: string | null;
            /** @enum {number} */
            author_role: 0 | 1 | 2;
            created_at: number;
            deleted: number;
            depth: number;
            edited_at: number | null;
            html: string;
            id: number;
            maintainer?: boolean;
            parent_id: number | null;
            reply_count: number;
            reply_to_name: string | null;
            root_id: number | null;
            signals?: components["schemas"]["Signals"];
            target_id: number;
            /** @enum {number} */
            target_kind: 0 | 1 | 2 | 3;
            user_id: number;
        };
        Restored: {
            href: string;
            /** @constant */
            ok: true;
        };
        Rfc: {
            events: components["schemas"]["RfcEvent"][];
            rfc: {
                author: string | null;
                author_avatar: string | null;
                body: string;
                comment_count: number;
                created_at: number;
                edited_at: number | null;
                html: string;
                id: number;
                locked: number;
                project: string | null;
                /** @enum {string} */
                status: "draft" | "discussion" | "accepted" | "rejected" | "implemented" | "withdrawn";
                title: string;
                updated_at: number;
                user_id: number;
                version: number;
            };
            rights: components["schemas"]["CommentRights"];
            signals: components["schemas"]["Signals"];
            watch: ("watching" | "tracking" | "muted") | null;
        };
        RfcEvent: {
            author: string | null;
            created_at: number;
            html?: string;
            id: number;
            note: string;
            /** @enum {string} */
            previous: "draft" | "discussion" | "accepted" | "rejected" | "implemented" | "withdrawn";
            /** @enum {string} */
            status: "draft" | "discussion" | "accepted" | "rejected" | "implemented" | "withdrawn";
        };
        RfcRow: {
            author: string | null;
            comment_count: number;
            created_at: number;
            id: number;
            project: string | null;
            /** @enum {string} */
            status: "draft" | "discussion" | "accepted" | "rejected" | "implemented" | "withdrawn";
            title: string;
            updated_at: number;
            user_id: number;
            version: number;
        };
        Rfcs: {
            more: boolean;
            rows: components["schemas"]["RfcRow"][];
        };
        Search: {
            hits: components["schemas"]["SearchHit"][];
            members: components["schemas"]["SearchMember"][];
            more: boolean;
        };
        SearchHit: {
            comments?: number;
            href: string;
            /** @enum {string} */
            kind: "thread" | "article" | "rfc" | "comment" | "blog" | "project" | "doc";
            localized: boolean;
            snippet: string;
            title: string;
        };
        SearchMember: {
            avatar_url: string | null;
            bio: string;
            name: string;
        };
        SeriesPart: {
            id: number;
            title: string;
        };
        Session: {
            githubEnabled: boolean;
            turnstileSiteKey: string;
            user: components["schemas"]["User"] | null;
        };
        Signals: {
            bookmarked: boolean;
            thanked: boolean;
            thanks: number;
            upvoted: boolean;
            upvotes: number;
        };
        Slug: {
            slug: string;
        };
        Space: {
            board_id: number;
            created_at: number;
            homepage: string | null;
            id: number;
            name: string;
            owners: string[];
            position: number;
            repo_url: string | null;
            slug: string;
            summary: string;
            thread_count: number;
        };
        Suggest: {
            articles: components["schemas"]["SearchHit"][];
            members: components["schemas"]["SearchMember"][];
            pages: components["schemas"]["SearchHit"][];
            projects: components["schemas"]["SearchHit"][];
            threads: components["schemas"]["SearchHit"][];
        };
        Thread: {
            accepted: components["schemas"]["RenderedComment"] | null;
            authorMaintainer: boolean;
            canAccept: boolean;
            rights: components["schemas"]["CommentRights"];
            signals: components["schemas"]["Signals"];
            thread: {
                accepted_comment_id: number | null;
                author: string | null;
                author_avatar: string | null;
                board_id: number;
                board_name: string;
                board_slug: string;
                body: string;
                comment_count: number;
                cover: string | null;
                created_at: number;
                edited_at: number | null;
                excerpt: string;
                html: string;
                id: number;
                /** @enum {string} */
                kind: "discussion" | "question" | "showcase";
                last_author: string | null;
                last_post_at: number;
                locked: number;
                participants: {
                    avatar_url: string | null;
                    name: string | null;
                }[];
                pinned: number;
                space_id: number | null;
                space_name: string | null;
                space_slug: string | null;
                title: string;
                topics: components["schemas"]["TopicRef"][];
                unread?: components["schemas"]["Unread"];
                user_id: number;
            };
            watch: ("watching" | "tracking" | "muted") | null;
        };
        ThreadRow: {
            accepted_comment_id: number | null;
            author: string | null;
            author_avatar: string | null;
            board_name: string;
            board_slug: string;
            comment_count: number;
            cover: string | null;
            created_at: number;
            excerpt: string;
            id: number;
            /** @enum {string} */
            kind: "discussion" | "question" | "showcase";
            last_author: string | null;
            last_post_at: number;
            locked: number;
            participants: {
                avatar_url: string | null;
                name: string | null;
            }[];
            pinned: number;
            space_name: string | null;
            space_slug: string | null;
            title: string;
            topics: components["schemas"]["TopicRef"][];
            unread?: components["schemas"]["Unread"];
            user_id: number;
        };
        Threads: {
            more: boolean;
            rows: components["schemas"]["ThreadRow"][];
        };
        Ticket: {
            assignee: string | null;
            assignee_id: number | null;
            author: string | null;
            body: string;
            created_at: number;
            html?: string;
            id: number;
            /** @enum {string} */
            status: "open" | "in_progress" | "waiting" | "resolved" | "closed";
            title: string;
            updated_at: number;
            user_id: number;
            version: number;
        };
        TicketMessage: {
            author: string | null;
            body: string;
            created_at: number;
            html?: string;
            id: number;
            /** @enum {string} */
            kind: "reply" | "status" | "assignment";
            previous: string | null;
        };
        TicketPage: {
            agents: {
                id: number;
                name: string | null;
            }[];
            messages: components["schemas"]["TicketMessage"][];
            more: boolean;
            staff: boolean;
            ticket: components["schemas"]["Ticket"];
        };
        Tickets: {
            more: boolean;
            rows: components["schemas"]["Ticket"][];
            staff: boolean;
        };
        Topic: {
            description: string;
            id: number;
            name: string;
            slug: string;
        };
        TopicCounts: {
            article_count: number;
            board_count: number;
            description: string;
            id: number;
            name: string;
            slug: string;
            thread_count: number;
        };
        TopicPage: {
            articles: components["schemas"]["ArticleRow"][];
            boards: {
                description: string;
                name: string;
                slug: string;
            }[];
            threads: components["schemas"]["Threads"];
            topic: components["schemas"]["Topic"];
        };
        TopicRef: {
            name: string;
            slug: string;
        };
        Unread: {
            count: number;
            first: number | null;
        };
        UnreadCount: {
            unread: number;
        };
        Uploaded: {
            url: string;
        };
        User: {
            avatar_url: string | null;
            banned: number;
            created_at: number;
            email: string;
            github_id: number | null;
            github_login: string | null;
            id: number;
            name: string | null;
            notify_email: number;
            notify_upvotes: number;
            totp_enabled: number;
            unread_notifications: number;
        };
        WriteSource: {
            /** @enum {string} */
            action: "create" | "edit";
            author: string | null;
            /** @enum {string} */
            client: "web" | "cli" | "mcp" | "api";
            client_name: string | null;
            client_version: string | null;
            created_at: number;
            id: number;
            token_id: number | null;
            token_name: string | null;
            user_agent: string | null;
        };
    };
    responses: never;
    parameters: {
        /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
        ForumClient: string;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
};
export type $defs = Record<string, never>;
export interface operations {
    getByKindByIdComments: {
        parameters: {
            query?: {
                order?: "top" | "oldest" | "newest";
                page?: number;
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
                kind: "threads" | "articles" | "rfcs" | "blogs";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Comments"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postByKindByIdComments: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
                kind: "threads" | "articles" | "rfcs" | "blogs";
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    body: string;
                    draft?: string;
                    parent?: number;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Created"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getByKindByIdSources: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
                kind: "threads" | "articles" | "rfcs" | "comments";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WriteSource"][];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getAnnouncements: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Announcements"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postAnnouncements: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    body: string;
                    draft?: string;
                    title: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Created"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteAnnouncementsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getArticles: {
        parameters: {
            query?: {
                board?: string;
                page?: number;
                sort?: "active" | "new" | "top-week" | "top-month" | "top-all";
                topic?: string;
                user?: string;
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Articles"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postArticles: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    body: string;
                    cover?: string;
                    draft?: string;
                    project?: string;
                    published: boolean;
                    series?: string;
                    series_order?: number;
                    summary: string;
                    title: string;
                    topics?: string[];
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Created"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getArticlesById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Article"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteArticlesById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchArticlesById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    body: string;
                    cover?: string;
                    draft?: string;
                    project?: string;
                    published: boolean;
                    series?: string;
                    series_order?: number;
                    summary: string;
                    title: string;
                    topics?: string[];
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    putArticlesByIdBoardsByBoard: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteArticlesByIdBoardsByBoard: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postArticlesByIdBoardsByBoardPin: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    pinned: boolean;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postArticlesByIdFeatured: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    featured: boolean;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Featured"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postArticlesByIdLock: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    locked: boolean;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getAuthConfirm: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Confirmation"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postAuthConfirmCode: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postAuthConfirmEmail: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    code: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postAuthConfirmTotp: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    code: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postAuthLogout: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Session"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getBoards: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Board"][];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postBoards: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    description: string;
                    kind: 0 | 2;
                    name: string;
                    slug: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Slug"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getBoardsByBoard: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BoardPage"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchBoardsByBoard: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    cover?: string;
                    description: string;
                    intro: string;
                    name: string;
                    owner_policies?: string[];
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteBoardsByBoardBySpace: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
                space: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchBoardsByBoardBySpace: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
                space: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    homepage?: string;
                    name: string;
                    repo_url?: string;
                    summary: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getBoardsByBoardAccess: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Access"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postBoardsByBoardGroups: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    description: string;
                    name: string;
                    space: string | null;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteBoardsByBoardGroupsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchBoardsByBoardGroupsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    description: string;
                    name: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postBoardsByBoardGroupsByIdMembers: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteBoardsByBoardGroupsByIdMembersByName: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
                id: number;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postBoardsByBoardGroupsByIdPolicies: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    policy: string;
                    resource: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteBoardsByBoardGroupsByIdPoliciesByBinding: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                binding: number;
                board: string;
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    putBoardsByBoardTopics: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                board: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    topics: string[];
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TopicRef"][];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postCliApprove: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    code: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postCliDeny: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    code: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postCliLogin: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    client?: string;
                    scopes?: ("read" | "post" | "comment" | "upload" | "notifications" | "moderate" | "admin")[];
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CliLogin"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getCliRequest: {
        parameters: {
            query: {
                code: string;
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CliRequest"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postCliToken: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    device_code: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CliToken"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getCommentsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommentLocation"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteCommentsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchCommentsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    body: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getDrafts: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Drafts"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getNotifications: {
        parameters: {
            query?: {
                filter?: "all" | "unread" | "mentions";
                page?: number;
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Notifications"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postNotificationsRead: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    id: number | null;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UnreadCount"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postRevisionsByIdRestore: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Restored"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getRfcs: {
        parameters: {
            query?: {
                page?: number;
                status?: "draft" | "discussion" | "accepted" | "rejected" | "implemented" | "withdrawn";
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Rfcs"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getRfcsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Rfc"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchRfcsByIdStatus: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    draft?: string;
                    note: string;
                    /** @enum {string} */
                    status: "draft" | "discussion" | "accepted" | "rejected" | "implemented" | "withdrawn";
                    version: number;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSearch: {
        parameters: {
            query: {
                lang?: "en" | "zh-CN";
                page?: number;
                q: string;
                type?: "all" | "docs" | "articles" | "threads" | "rfcs" | "comments" | "members";
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Search"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSecurityDevices: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Device"][];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteSecurityDevicesById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSession: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Session"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchSession: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Session"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSiteAccess: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Access"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postSiteGroups: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    description: string;
                    name: string;
                    space: string | null;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteSiteGroupsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchSiteGroupsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    description: string;
                    name: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postSiteGroupsByIdMembers: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteSiteGroupsByIdMembersByName: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postSiteGroupsByIdPolicies: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    policy: string;
                    resource: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteSiteGroupsByIdPoliciesByBinding: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                binding: number;
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postSourcesByIdRevoke: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSuggest: {
        parameters: {
            query: {
                lang?: "en" | "zh-CN";
                q: string;
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Suggest"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getThreads: {
        parameters: {
            query?: {
                board?: string;
                page?: number;
                sort?: "active" | "new" | "top-week" | "top-month" | "top-all";
                space?: string;
                topic?: string;
                view?: "unsolved";
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Threads"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postThreads: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    board: string;
                    body: string;
                    draft?: string;
                    /**
                     * @default discussion
                     * @enum {string}
                     */
                    kind?: "discussion" | "question" | "showcase";
                    space?: string;
                    title: string;
                    topics?: string[];
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Created"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getThreadsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Thread"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteThreadsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchThreadsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    body: string;
                    /**
                     * @default discussion
                     * @enum {string}
                     */
                    kind?: "discussion" | "question" | "showcase";
                    title: string;
                    topics?: string[];
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postThreadsByIdAccepted: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    comment: number | null;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postThreadsByIdModerate: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    action: "pin" | "unpin" | "lock" | "unlock" | "delete";
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getTickets: {
        parameters: {
            query?: {
                mine?: "1";
                page?: number;
                status?: "open" | "in_progress" | "waiting" | "resolved" | "closed";
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tickets"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postTickets: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    body: string;
                    draft?: string;
                    title: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Created"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getTicketsById: {
        parameters: {
            query?: {
                page?: number;
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TicketPage"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchTicketsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    assignee: number | null;
                    /** @enum {string} */
                    status: "open" | "in_progress" | "waiting" | "resolved" | "closed";
                    version: number;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postTicketsByIdMessages: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    body: string;
                    draft?: string;
                    version: number;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getToken: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccessTokenInfo"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteToken: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postTokenReports: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    token: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getTokens: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccessToken"][];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postTokens: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    expires_in_days?: number;
                    name: string;
                    scopes: ("read" | "post" | "comment" | "upload" | "notifications" | "moderate" | "admin")[];
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NewAccessToken"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    deleteTokensById: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getTopics: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TopicCounts"][];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postTopics: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    description: string;
                    name: string;
                    slug: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Slug"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getTopicsBySlug: {
        parameters: {
            query?: {
                page?: number;
            };
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TopicPage"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchTopicsBySlug: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    description: string;
                    name: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postUploads: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "image/avif": string;
                "image/gif": string;
                "image/jpeg": string;
                "image/png": string;
                "image/webp": string;
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Uploaded"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getUsersByName: {
        parameters: {
            query?: never;
            header?: {
                /** @description What kind of client sends the request, as `<kind>` or `<kind> <name>/<version>` with kind one of cli, mcp or api, e.g. `mcp` or `cli 0x00-forum/0.2.0`. Writes record it only as self-reported detail: the server decides the source from the credential, and mcp only refines a write made with an access token. */
                "X-Forum-Client"?: components["parameters"]["ForumClient"];
            };
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Profile"];
                };
            };
            /** @description An error; the status code follows the error key. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
}
