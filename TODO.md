### POST Structure 
```
{
  postId: string,
  creatorName: string,
  creatorAddress: string,
  postType: "NORMAL" | "TRADEABLE",

  text?: string,
  mediaMeta?: {
    url: string,
    type: "image" | "video",
    size: number
  },

  parentPostId?: string | null,
  rootPostId: string,

  postMeta: {
    likes
  }

  createdAt: string,
  visibility: "PUBLIC" | "FOLLOWERS"
}
```

