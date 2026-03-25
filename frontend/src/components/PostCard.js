import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
  Card, CardContent, Typography, Button,
  TextField, Box, Divider
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CommentIcon from '@mui/icons-material/Comment';

function PostCard({ post, onRefresh }) {
  const { user } = useAuth();
  const [comment, setComment] = useState('');
  const [showComments, setShowComments] = useState(false);

  const handleLike = async () => {
    try {
      await axios.put(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/posts/${post._id}/like`, {}, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      onRefresh();
    } catch (err) {
      alert('Like karne mein error!');
    }
  };

  const handleComment = async () => {
    if (!comment) return;
    try {
      await axios.post(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/posts/${post._id}/comment`,
        { text: comment },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setComment('');
      onRefresh();
    } catch (err) {
      alert('Comment karne mein error!');
    }
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="subtitle1" fontWeight="bold">@{post.username}</Typography>
        <Typography variant="caption" color="text.secondary">
          {new Date(post.createdAt).toLocaleString()}
        </Typography>
        {post.text && <Typography sx={{ mt: 1 }}>{post.text}</Typography>}
        {post.imageUrl && (
          <Box sx={{ mt: 1 }}>
            <img
              src={`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}${post.imageUrl}`}
              alt="post"
              style={{ width: '100%', borderRadius: 8 }}
            />
          </Box>
        )}
        <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
          <Button startIcon={<FavoriteIcon />} onClick={handleLike}
            color={post.likes.includes(user?.username) ? 'error' : 'inherit'}>
            {post.likes.length}
          </Button>
          <Button startIcon={<CommentIcon />}
            onClick={() => setShowComments(!showComments)}>
            {post.comments.length}
          </Button>
        </Box>
        {showComments && (
          <Box sx={{ mt: 2 }}>
            <Divider sx={{ mb: 1 }} />
            {post.comments.map((c, i) => (
              <Typography key={i} variant="body2" sx={{ mb: 0.5 }}>
                <strong>@{c.username}:</strong> {c.text}
              </Typography>
            ))}
            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              <TextField size="small" fullWidth
                placeholder="Comment likho..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <Button variant="contained" onClick={handleComment}>Send</Button>
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default PostCard;