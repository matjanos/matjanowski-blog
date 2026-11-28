import React, { useState, useEffect } from "react"
import { BiCommentError } from "react-icons/bi"
import { ThreeDots } from "react-loader-spinner"
import ReactMarkdown from "react-markdown"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism"

interface CommentsProps {
  issueNo: number
}

interface IComment {
  body: string
  date: Date
  authorName: string
  authorUrl: string
  avatarUrl: string
}

const apiUrl = "https://api.github.com/repos/matjanos/matjanowski-blog/"
const githubUrl = "https://github.com/matjanos/matjanowski-blog/"

const Comments: React.FC<CommentsProps> = ({ issueNo }) => {
  const [items, setItems] = useState<any[]>([])
  const [error, setError] = useState<any>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (!issueNo) return
    fetch(`${apiUrl}issues/${issueNo}/comments`)
      .then(res => res.json())
      .then(
        result => {
          setIsLoaded(true)
          setItems(result)
        },
        error => {
          setIsLoaded(true)
          setError(error)
        }
      )
  }, [issueNo])

  if (!issueNo) {
    return <div className="comment-info">Comments are disabled for this post.</div>
  }

  if (!isLoaded) {
    return (
      <div className="comment-info">
        <ThreeDots radius={100} color="#F0563D" height={100} width={100} />
      </div>
    )
  }

  if (error) {
    return <span>Error on getting comments: {error.message || error}</span>
  }

  const renderNewCommentLink = () => (
    <div className="link-wrapper">
      <a
        className="add-comment-lnk"
        target="_blank"
        rel="noopener noreferrer"
        href={`${githubUrl}issues/${issueNo}`}
      >
        Add a comment with GitHub
      </a>
    </div>
  )

  if (!items.length) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          {" "}
          <BiCommentError />
        </div>
        {renderNewCommentLink()}
      </div>
    )
  }

  const renderComment = (comment: IComment) => (
    <div className="comment" key={comment.date.toISOString()}>
      <header>
        <a href={comment.authorUrl}>
          <img src={comment.avatarUrl} className="comment-author-avatar" alt={comment.authorName} />
          <span className="comment-author">{comment.authorName}</span>
        </a>
        <span className="comment-date">{comment.date.toDateString()}</span>
      </header>
      <span className="comment-body">
        <ReactMarkdown
          children={comment.body}
          components={{
            code({ children, className }) {
              const match = /language-(\w+)/.exec(className || '') || []
              return (
                <SyntaxHighlighter
                  style={vscDarkPlus}
                  language={match[1]}
                  children={String(children).replace(/\n$/, '')}
                />
              )
            },
          }}
        />
      </span>
    </div>
  )

  const allComments = items.map(i => ({
    body: i.body,
    date: new Date(i.created_at),
    authorName: i.user.login,
    authorUrl: i.user.html_url,
    avatarUrl: i.user.avatar_url,
  }))

  return (
    <div className="comments-wrapper">
      {renderNewCommentLink()}
      {allComments.map(c => renderComment(c))}
    </div>
  )
}

export default Comments
