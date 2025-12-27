import { AppBar, Avatar, Badge, Box, InputBase, Menu, MenuItem, styled, Toolbar, Typography } from '@mui/material'
import React, { useState } from 'react'
import AdbIcon from '@mui/icons-material/Adb';
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';

const StyledToolbar = styled(Toolbar)({
	display: "flex",
	justifyContent: "space-between",
})

const Search = styled("div")(({ theme }) => ({
	backgroundColor: "rgba(255, 255, 255, 0.4)",
	padding: "0 10px",
	borderRadius: '20px',
	width: "40%",
	display: 'flex',
	alignItems: 'center',
	transition: 'all 0.3s ease',
	border: '1px solid rgba(255,255,255,0.4)',
	gap: '10px',
	'&:hover': {
		width: "50%",
		backgroundColor: "rgba(255, 255, 255, 0.6)",
		boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
	},
	'&:focus-within': {
		width: "55%",
		backgroundColor: "rgba(255, 255, 255, 0.8)",
		boxShadow: "0 4px 15px rgba(0,0,0,0.15)"
	}
}));

const Icons = styled(Box)(({ theme }) => ({
	display: "none",
	alignItems: "center",
	gap: "20px",
	[theme.breakpoints.up("sm")]: {
		display: "flex"
	}
}));

const UserBox = styled(Box)(({ theme }) => ({
	display: "flex",
	alignItems: "center",
	gap: "10px",
	[theme.breakpoints.up("sm")]: {
		display: "none"
	}
}));

const Navbar = ({ setMenuOpen, menuOpen }) => {
	const [open, setOpen] = useState(false);

	return (
		<AppBar position='sticky' sx={{
			background: 'linear-gradient(90deg, rgba(2,0,36,0.9) 0%, rgba(9,9,121,0.9) 35%, rgba(5, 93, 111, 0.9) 100%)', // Vibrant modern gradient
			backdropFilter: 'blur(10px)',
			boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
			borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
			color: 'white'
		}}>
			<StyledToolbar>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
					<MenuIcon
						onClick={() => setMenuOpen(!menuOpen)}
						sx={{ display: { xs: "block", sm: "none" }, color: "inherit" }} />
					<Typography
						variant='h5'
						sx={{
							display: { xs: "none", sm: "block" },
							fontWeight: 800,
							color: 'white',
							letterSpacing: '-0.5px',
							textShadow: '0 2px 4px rgba(0,0,0,0.2)'
						}}
					>
						LAMA DEV
					</Typography>
				</Box>

				<Search>
					<SearchIcon sx={{ color: 'rgba(0,0,0,0.6)' }} />
					<InputBase placeholder='search...' fullWidth sx={{ color: 'black' }} />
				</Search>

				<Icons>
					<Badge badgeContent={4} color="error" sx={{ '& .MuiBadge-badge': { animation: 'pulse 2s infinite' } }}>
						<MailIcon color="inherit" />
					</Badge>
					<Badge badgeContent={2} color="error">
						<NotificationsIcon color="inherit" />
					</Badge>
					<Avatar
						sx={{
							width: 35,
							height: 35,
							cursor: 'pointer',
							border: '2px solid white',
							boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
							transition: 'transform 0.2s',
							'&:hover': { transform: 'scale(1.1)' }
						}}
						alt="Remy Sharp"
						src="/static/images/avatar/1.jpg"
						onClick={e => setOpen(true)}
					/>
				</Icons>
				<UserBox onClick={e => setOpen(true)}>
					<Avatar sx={{ width: 30, height: 30 }} alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
					<Typography variant='span' fontWeight={500}>John</Typography>
				</UserBox>
			</StyledToolbar>
			<Menu
				id="basic-menu"
				open={open}
				onClose={(e) => setOpen(false)}
				anchorOrigin={{
					vertical: "top",
					horizontal: "right"
				}}
				transformOrigin={{
					vertical: "top",
					horizontal: "right"
				}}
				PaperProps={{
					sx: {
						mt: 1.5,
						borderRadius: 2,
						boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
					}
				}}
			>
				<MenuItem onClick={(e) => setOpen(false)}>Profile</MenuItem>
				<MenuItem onClick={(e) => setOpen(false)}>My account</MenuItem>
				<MenuItem onClick={(e) => setOpen(false)}>Logout</MenuItem>
			</Menu>
		</AppBar>
	)
}

export default Navbar
