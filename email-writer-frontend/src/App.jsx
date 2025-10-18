import { useState } from 'react';
import './App.css';
import axios from 'axios';
import { Box, Container, Typography, TextField, FormControl, MenuItem, 
  InputLabel, Select, Button, CircularProgress,Snackbar,Alert } from '@mui/material';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');



  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/api/email/generate', {
        emailContent,
        tone
      });
      setGeneratedReply(typeof response.data === 'string' ?
        response.data : JSON.stringify(response.data)
      );
    } catch (error) {
      console.error("Error generating email", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant='h3' component="h1" gutterBottom>
        Email Reply Generator
      </Typography>
      <Box sx={{ mx: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          label="orginal email content"
          value={emailContent || ''}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{ mb: 2 }}
        />
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Tone (Optional)</InputLabel>
          <Select
            value={tone || ''}
            label="Tone (Optional)"
            onChange={(e) => setTone(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="Professional">Professional</MenuItem>
            <MenuItem value="Casual">Casual</MenuItem>
            <MenuItem value="Friendly">Friendly</MenuItem>
          </Select>
        </FormControl>

        <Button variant="contained" onClick={handleSubmit}
          disabled={!emailContent || loading}>{loading ? <CircularProgress size={24} /> : 'Generate Reply'}</Button>
      </Box>


      <Box sx={{ mx: 3, my: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={12}
          variant="outlined"
          value={generatedReply || ''}
          inputProps={{ readOnly: true }}
          sx={{ mb: 2 }}
        />
        <Button variant='outlined'
          onClick={() => {
            if (generatedReply.trim()) {
              navigator.clipboard.writeText(generatedReply);
              setSnackbarMessage("Copied to Clipboard!");
              setSnackbarSeverity("success");
              setSnackbarOpen(true);
            } else {
              setSnackbarMessage("Nothing to copy!");
              setSnackbarSeverity("warning");
              setSnackbarOpen(true);
            }
          }}
        >Copy to Clipboard</Button>
    </Box>

    <Snackbar 
  open={snackbarOpen} 
  autoHideDuration={3000} 
  onClose={() => setSnackbarOpen(false)}
  anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
>
  <Alert 
    onClose={() => setSnackbarOpen(false)} 
    severity={snackbarSeverity} 
    sx={{ width: '100%' }}
  >
    {snackbarMessage}
  </Alert>
</Snackbar>


    </Container >
  )
}

export default App
