export type paths = {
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
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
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
        post?: never;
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
        CommentRights: {
            comment: boolean;
            editAny: boolean;
            maxDepth: number | null;
            moderate: boolean;
        };
        Creator: {
            bio: string;
            maintainer: string[];
            website: string | null;
        };
        Error: {
            /** @enum {string} */
            error: "email" | "captcha" | "tooSoon" | "tooMany" | "sendFailed" | "code" | "banned" | "github" | "githubState" | "githubEmail" | "githubTaken" | "passkey" | "secondFactor" | "secondFactorExpired" | "name" | "nameTaken" | "title" | "body" | "board" | "slug" | "slugTaken" | "spaceName" | "summary" | "url" | "noSuchUser" | "lastOwner" | "locked" | "rate" | "notFound" | "auth" | "forbidden" | "origin" | "network" | "draft" | "image" | "topics" | "articleBody" | "conflict" | "pending" | "policy" | "resource" | "builtin" | "path" | "depth" | "links";
        };
        OutlineEntry: {
            depth: 2 | 3;
            id: string;
            text: string;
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
        TopicRef: {
            name: string;
            slug: string;
        };
        Unread: {
            count: number;
            first: number | null;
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
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
};
export type $defs = Record<string, never>;
export interface operations {
    getArticlesById: {
        parameters: {
            query?: never;
            header?: never;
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
    getBoards: {
        parameters: {
            query?: never;
            header?: never;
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
    getSearch: {
        parameters: {
            query: {
                lang?: "en" | "zh-CN";
                page?: number;
                q: string;
                type?: "all" | "docs" | "articles" | "threads" | "rfcs" | "comments" | "members";
            };
            header?: never;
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
    getSession: {
        parameters: {
            query?: never;
            header?: never;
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
            header?: never;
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
    getThreadsById: {
        parameters: {
            query?: never;
            header?: never;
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
}
