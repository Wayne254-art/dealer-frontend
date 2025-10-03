import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetch_comments, post_comment, reply_to_comment } from '../store/reducers/comment.reducer';

const Comments = () => {
    const [newComment, setNewComment] = useState({ name: "", email: "", text: "" });
    const [newReply, setNewReply] = useState({ text: "", name: "", email: "" });
    const [showReplyForm, setShowReplyForm] = useState(false);
    const [replyTo, setReplyTo] = useState(null);
    const [expandedComment, setExpandedComment] = useState(null);

    const dispatch = useDispatch();
    const { comments, loading, error } = useSelector((state) => state.comments)

    useEffect(() => {
        dispatch(fetch_comments());
    }, [dispatch]);

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        const { name, email, text } = newComment;
        if (name && email && text) {
            await dispatch(post_comment({ name, email, content: text }));
            setNewComment({ name: "", email: "", text: "" });
        }
    };

    const handleReplySubmit = async (e) => {
        e.preventDefault();

        const { name, email, text } = newReply;

        if (name && email && text) {
            try {
                await dispatch(
                    reply_to_comment({
                        commentId: replyTo,
                        reply: { name, email, content: text },
                    })
                );

                setNewReply({ text: "", name: "", email: "" });
                setShowReplyForm(false);
                setReplyTo(null);
            } catch (error) {
                console.error("Failed to submit reply:", error);
            }
        } else {
            console.warn("All fields are required to submit a reply.");
        }
    };


    const handleToggleReplies = (commentId) => {
        setExpandedComment((prev) => (prev === commentId ? null : commentId));
    };

    const formatDate = (dateString) => {
        const options = { year: "numeric", month: "long", day: "numeric" };
        return new Date(dateString).toLocaleDateString("en-US", options);
    };

    if (loading) return <p>Loading comments...</p>;
    if (error) return <p>Error loading comments: {error}</p>;

    return (
        <div className='py-6'>
            <div className='bg-gray-100 shadow-md rounded-lg p-6 mb-8'>
                <h2 className='text-xl font-bold mb-4'>Add a Comment</h2>
                <p className='mb-2'>Your Email Address will not be published anywhere in our platform!</p>
                <form onSubmit={handleCommentSubmit}>
                    <textarea
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows="4"
                        placeholder="Opinion"
                        value={newComment.text}
                        onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
                        required
                    />
                    <div className="grid md:grid-cols-1 grid-cols-3 gap-4 mt-4">
                        <input
                            type="text"
                            className="p-3 border border-gray-300 rounded-lg"
                            placeholder="Single Name*"
                            value={newComment.name}
                            onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}
                            required
                        />
                        <input
                            type="email"
                            className="p-3 border border-gray-300 rounded-lg"
                            placeholder="Email*"
                            value={newComment.email}
                            onChange={(e) => setNewComment({ ...newComment, email: e.target.value })}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-600 mt-4"
                    >
                        Add comment
                    </button>
                </form>
            </div>

            <div className="bg-white shadow-md rounded-lg p-6 max-h-96 overflow-y-auto">
                <h2 className="text-xl font-bold mb-6">Comments ({comments.length})</h2>
                {comments.map((comment) => (
                    <div key={comment.commentId} className="mb-8 border-b pb-6">
                        <div className="flex items-start gap-4">
                            <img
                                src="https://i.pravatar.cc/48?u=${comment.email}" // You can replace this with your own avatar system
                                alt={comment.name}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg">{comment.name}</h3>
                                <p className="text-gray-700 mt-1">{comment.content}</p>
                                <div className="flex items-center text-sm text-red-500 gap-4 mt-2">
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"
                                            viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round"
                                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        {formatDate(comment.createdAt)}
                                    </span>
                                    <button
                                        onClick={() => {
                                            setReplyTo(comment.commentId);
                                            setShowReplyForm(true);
                                        }}
                                        className="hover:underline"
                                    >
                                        Reply
                                    </button>
                                </div>

                                {/* Replies */}
                                {comment.replies?.length > 0 && (
                                    <>
                                        <button
                                            onClick={() => handleToggleReplies(comment.commentId)}
                                            className="text-red-500 text-sm mt-3 hover:underline"
                                        >
                                            {expandedComment === comment.commentId
                                                ? `Hide Replies (${comment.replies.length})`
                                                : `View Replies (${comment.replies.length})`}
                                        </button>
                                        <div
                                            className={`transition-all overflow-hidden duration-500 ease-in-out ${expandedComment === comment.commentId ? "max-h-screen mt-4" : "max-h-0"
                                                }`}
                                        >
                                            {comment.replies.map((reply) => (
                                                <div
                                                    key={reply.replyId}
                                                    className="flex items-start gap-4 ml-8 mt-4 border-t pt-4"
                                                >
                                                    <img
                                                        src="https://i.pravatar.cc/48?u=${reply.email}"
                                                        alt={reply.name}
                                                        className="w-10 h-10 rounded-full object-cover"
                                                    />
                                                    <div>
                                                        <h4 className="font-semibold">{reply.name}</h4>
                                                        <p className="text-gray-700 mt-1">{reply.content}</p>
                                                        <p className="text-sm text-red-500 mt-1">
                                                            {formatDate(reply.createdAt)}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Reply Form */}
                {showReplyForm && (
                    <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-[80%]">
                            <h2 className="text-lg font-bold mb-4">
                                Reply to {comments.find((comment) => comment.commentId === replyTo)?.name}
                            </h2>
                            <form onSubmit={handleReplySubmit}>
                                <textarea
                                    className="w-full p-3 border border-gray-300 rounded-lg"
                                    rows="4"
                                    placeholder="Reply"
                                    value={newReply.text}
                                    onChange={(e) => setNewReply({ ...newReply, text: e.target.value })}
                                    required
                                ></textarea>
                                <div className="grid grid-cols-3 md:grid-cols-1 gap-4 mt-4">
                                    <input
                                        type="text"
                                        className="p-3 border border-gray-300 rounded-lg"
                                        placeholder="Single Name*"
                                        value={newReply.name}
                                        onChange={(e) => setNewReply({ ...newReply, name: e.target.value })}
                                        required
                                    />
                                    <input
                                        type="email"
                                        className="p-3 border border-gray-300 rounded-lg"
                                        placeholder="Email*"
                                        value={newReply.email}
                                        onChange={(e) => setNewReply({ ...newReply, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="flex justify-end gap-4 mt-4">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowReplyForm(false);
                                            setReplyTo(null);
                                        }}
                                        className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                                    >
                                        Post Reply
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>

        </div>
    )
}

export default Comments