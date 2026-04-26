import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MemberPage = () => {
  const navigate = useNavigate();
  const [postText, setPostText] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("communityPosts")) || [];
    setPosts(savedPosts);
  }, []);

  const handlePost = (e) => {
    e.preventDefault();
    if (!postText) return alert("Write something first!");

    const newPost = {
      id: Date.now(),
      author: "Space User", // Pwede mong gawing dynamic based sa login
      content: postText,
      timestamp: new Date().toLocaleString()
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem("communityPosts", JSON.stringify(updatedPosts));
    setPostText("");
    alert("Posted to Space! 🚀");
  };

  return (
    <div style={{ padding: '30px', color: 'white', maxWidth: '600px', margin: 'auto' }}>
      <h2>Welcome to Member Space! 🌌</h2>
      
      <form onSubmit={handlePost} style={{ marginBottom: '40px' }}>
        <textarea 
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
          placeholder="Share your thoughts..."
          style={{ width: '100%', height: '80px', borderRadius: '10px', padding: '10px' }}
        />
        <button type="submit" className="game-btn" style={{ marginTop: '10px' }}>POST</button>
      </form>

      <h3>Recent Activity</h3>
      {posts.map(post => (
        <div key={post.id} style={{ borderBottom: '1px solid #333', padding: '10px 0' }}>
          <p><strong>{post.author}</strong> <small>{post.timestamp}</small></p>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
};

export default MemberPage;