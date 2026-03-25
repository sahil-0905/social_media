import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Box, TextField, Button, Typography } from '@mui/material';

function CreatePost({ onPostCreated }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const { user } = useAuth();

  const handleSubmit = async () => {
    if (!text && !image) return alert('Text ya image dono mein se ek zaroori hai!');

    const formData = new FormData();
    if (text) formData.append('text', text);
    if (image) formData.append('image', image);

    try {
      await axios.post(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/posts`, formData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setText('');
      setImage(null);
      onPostCreated();
    } catch (err) {
      alert('Post create karne mein error!');
    }
  };

  return (
    <Box sx={{ p: 2, mb: 3, border: '1px solid #ddd', borderRadius: 2 }}>
      <Typography variant="h6" mb={1}>Create Post</Typography>
      <TextField
        fullWidth multiline rows={3}
        placeholder="Kya soch rahe ho?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        sx={{ mb: 1 }}
      />
      <input type="file" accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        style={{ marginBottom: '8px', display: 'block' }}
      />
      <Button variant="contained" onClick={handleSubmit}>Post karo</Button>
    </Box>
  );
}

export default CreatePost;