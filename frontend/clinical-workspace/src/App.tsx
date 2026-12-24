import "./App.css";
import { Box, Typography } from "@mui/material";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainLayout from "./components/MainLayout";

function App() {
  return (
    <MainLayout>
      <Typography variant="h4">Work Queue</Typography>
    </MainLayout>
  );
}

export default App;
