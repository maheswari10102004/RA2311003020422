import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  TextField,
  Typography,
  Chip,
} from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import DeleteIcon from "@mui/icons-material/Delete";import 
{ Log } from "../../logging_middleware/logger";

function App() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [notifications, setNotifications] = useState([]);

  const addNotification = async () => {
    if (!title.trim() || !message.trim()) {
      await Log("error", "component", "User tried to create notification with empty fields");
      alert("Please enter both title and message");
      return;
    }

    const newNotification = {
      id: Date.now(),
      title,
      message,
      createdAt: new Date().toLocaleString(),
    };

    setNotifications([newNotification, ...notifications]);
    await Log("info", "state", "New notification added to state");

    setTitle("");
    setMessage("");
  };

  const deleteNotification = async (id) => {
    setNotifications(notifications.filter((item) => item.id !== id));
    await Log("warn", "state", "Notification deleted from state");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #e0f2fe 100%)",
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            borderRadius: 5,
            boxShadow: "0 20px 50px rgba(15, 23, 42, 0.12)",
            p: { xs: 2, sm: 3 },
          }}
        >
          <CardContent>
            <Stack alignItems="center" spacing={1} mb={3}>
              <NotificationsActiveIcon color="primary" sx={{ fontSize: 45 }} />
              <Typography variant="h4" fontWeight={700} textAlign="center">
                Notification System
              </Typography>
              <Typography color="text.secondary" textAlign="center">
                Create, view, and manage notifications easily.
              </Typography>
            </Stack>

            <Stack spacing={2}>
              <TextField
                label="Notification Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                fullWidth
              />

              <TextField
                label="Notification Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                fullWidth
                multiline
                rows={3}
              />

              <Button
                variant="contained"
                size="large"
                onClick={addNotification}
                sx={{
                  borderRadius: 3,
                  py: 1.3,
                  fontWeight: 700,
                }}
              >
                Add Notification
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Stack spacing={2} mt={3}>
          {notifications.length === 0 ? (
            <Card sx={{ borderRadius: 4, textAlign: "center", p: 3 }}>
              <Typography color="text.secondary">
                No notifications yet. Add your first notification above.
              </Typography>
            </Card>
          ) : (
            notifications.map((item) => (
              <Card
                key={item.id}
                sx={{
                  borderRadius: 4,
                  boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
                }}
              >
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" gap={2}>
                    <Box>
                      <Chip label="New" color="primary" size="small" sx={{ mb: 1 }} />
                      <Typography variant="h6" fontWeight={700}>
                        {item.title}
                      </Typography>
                      <Typography color="text.secondary" mt={0.5}>
                        {item.message}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {item.createdAt}
                      </Typography>
                    </Box>

                    <Button
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => deleteNotification(item.id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            ))
          )}
        </Stack>
      </Container>
    </Box>
  );
}

export default App;