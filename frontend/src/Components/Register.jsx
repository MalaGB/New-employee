import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import axios from "axios";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "USER",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const payload = {
        username: formData.username,
        password: formData.password,
        roles: [formData.role],
      };
      const response = await axios.post(
        "http://localhost:8081/api/auth/register",
        payload
      );
      setSuccessMessage(response.data);
      setFormData({ username: "", password: "", role: "USER" });
    } catch (error) {
      if (error.response) {
        setErrorMessage(error.response.data);
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#121212"
    >
      <Card
        sx={{
          width: 400,
          padding: 3,
          borderRadius: "12px",
          backgroundColor: "#1e1e1e",
          color: "#f1f1f1",
          boxShadow: 5,
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#f1f1f1", mb: 3 }}
          >
            Register
          </Typography>

          <form onSubmit={handleSubmit} noValidate>
            <TextField
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              variant="outlined"
              margin="normal"
              fullWidth
              required
              size="medium"
              autoComplete="username"
              InputLabelProps={{ style: { color: "#bbb" } }}
              InputProps={{
                style: { color: "#fff", borderColor: "#444" },
              }}
            />

            <TextField
              label="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              variant="outlined"
              margin="normal"
              fullWidth
              required
              size="medium"
              autoComplete="new-password"
              InputLabelProps={{ style: { color: "#bbb" } }}
              InputProps={{
                style: { color: "#fff" },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={togglePasswordVisibility} edge="end" sx={{ color: "#ccc" }}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <FormControl fullWidth margin="normal">
              <FormLabel sx={{ color: "#ccc", mb: 1 }}>Select Role</FormLabel>
              <RadioGroup
                row
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <FormControlLabel
                  value="USER"
                  control={<Radio sx={{ color: "#bbb" }} />}
                  label="User"
                  sx={{ color: "#ccc" }}
                />
                <FormControlLabel
                  value="ADMIN"
                  control={<Radio sx={{ color: "#bbb" }} />}
                  label="Admin"
                  sx={{ color: "#ccc" }}
                />
              </RadioGroup>
            </FormControl>

            <Box mt={3}>
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                fullWidth
                size="large"
                sx={{
                  backgroundColor: "#1549d6ff",
                  color: "#000",
                  fontWeight: "medium",
                  "&:hover": { backgroundColor: "#219eacff" },
                }}
              >
                {loading ? <CircularProgress size={24} sx={{ color: "#000" }} /> : "Register"}
              </Button>
            </Box>
          </form>

          {successMessage && (
            <Typography mt={2} color="#4caf50" align="center">
              {successMessage}
            </Typography>
          )}
          {errorMessage && (
            <Typography mt={2} color="#f44336" align="center">
              {errorMessage}
            </Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Register;
