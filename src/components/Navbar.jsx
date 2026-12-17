import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";

const pages = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Education", href: "#education", id: "education" },
];

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [activePage, setActivePage] = React.useState(pages[0].name);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let current = pages[0].name;

      for (const page of pages) {
        const el = document.getElementById(page.id);
        if (el && scrollMarker >= el.offsetTop) {
          current = page.name;
        }
      }

      setActivePage(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handlePageChange = (pageName) => {
    setActivePage(pageName);
    handleCloseNavMenu();
  };

  return (
    <AppBar
      className="sm:px-32"
      position="fixed"
      sx={{
        backgroundColor: "rgba(0, 0, 0, 0.85)",
        backdropFilter: "blur(8px)",
        zIndex: 1100,
      }}
    >
      <Container
        maxWidth="xl"
        sx={{ paddingLeft: { xs: 0, md: 2 }, paddingRight: { xs: 0, md: 2 } }}
      >
        <Toolbar
          disableGutters
          sx={{ paddingLeft: { xs: 1, md: 0 }, paddingRight: { xs: 1, md: 0 } }}
        >
          <img
            src="/l.png"
            alt="Logo"
            className="h-12 w-auto mr-4 rounded-full"
          />
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#home"
            sx={{
              mr: 2,
              display: { md: "none", lg: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "white",
              textDecoration: "none",
            }}
          >
            Dhananjay Mangal
          </Typography>
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              justifyContent: "flex-end",
            }}
          >
            {pages.map((page) => (
              <Button
                key={page.name}
                href={page.href}
                sx={{
                  mx: 1,
                  color: "white",
                  textDecoration:
                    activePage === page.name ? "underline" : "none",
                  textUnderlineOffset:
                    activePage === page.name ? "6px" : "none",
                  textDecorationThickness:
                    activePage === page.name ? "2px" : "none",
                  textDecorationStyle:
                    activePage === page.name ? "solid" : "none",
                  textDecorationColor:
                    activePage === page.name ? "red" : "none",
                }}
                onClick={() => handlePageChange(page.name)}
              >
                {page.name}
              </Button>
            ))}
          </Box>
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              justifyContent: "flex-end",
            }}
          >
            <IconButton
              size="large"
              sx={{ color: "white" }}
              aria-label="menu"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
            >
              {anchorElNav ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              keepMounted
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: "block", md: "none" } }}
            >
              {pages.map((page) => (
                <MenuItem
                  key={page.name}
                  component="a"
                  href={page.href}
                  onClick={() => handlePageChange(page.name)}
                >
                  <Typography
                    textAlign="center"
                    sx={{
                      textDecoration:
                        activePage === page.name ? "underline" : "none",
                      textUnderlineOffset:
                        activePage === page.name ? "6px" : "none",
                      textDecorationThickness:
                        activePage === page.name ? "2px" : "none",
                      textDecorationStyle:
                        activePage === page.name ? "solid" : "none",
                    }}
                  >
                    {page.name}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
