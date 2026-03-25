import { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Typography, CircularProgress } from '@mui/material';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import { useAuth } from '../context/AuthContext';

function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/posts`);
      setPosts(res.data);
    } catch (err) {
      console.error('Posts fetch karne mein error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      {user && <CreatePost onPostCreated={fetchPosts} />}
      <Typography variant="h5" mb={2}>Feed</Typography>
      {loading ? (
        <CircularProgress />
      ) : posts.length === 0 ? (
        <Typography>Koi post nahi hai abhi!</Typography>
      ) : (
        posts.map((post) => (
          <PostCard key={post._id} post={post} onRefresh={fetchPosts} />
        ))
      )}
    </Container>
  );
}

export default Feed;