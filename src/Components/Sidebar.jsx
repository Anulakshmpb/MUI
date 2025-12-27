import React from 'react';
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Switch, useTheme } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ExploreIcon from '@mui/icons-material/Explore';
import GroupsIcon from '@mui/icons-material/Groups';
import MessageIcon from '@mui/icons-material/Message';
import Diversity3Icon from '@mui/icons-material/Diversity3';
import SettingsIcon from '@mui/icons-material/Settings';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import MenuIcon from '@mui/icons-material/Menu';
import BedtimeIcon from '@mui/icons-material/Bedtime';
import SunnyIcon from '@mui/icons-material/Sunny';
import Add from './Add';

const Sidebar = ({ mode, setMode, menuOpen }) => {
	const theme = useTheme();
	const [activeItem, setActiveItem] = React.useState('#home');

	const menuItems = [
		{ text: "HomePage", icon: <HomeIcon />, href: '#home' },
		{ text: "Explore", icon: <ExploreIcon />, href: '#explore' },
		{ text: "Groups", icon: <GroupsIcon />, href: '#groups' },
		{ text: "Friends", icon: <Diversity3Icon />, href: '#friends' },
		{ text: "Messages", icon: <MessageIcon />, href: '#message' },
		// { text: "Notifications", icon: <NotificationsActiveIcon />, href: '#noti' },
		{ text: "Profile", icon: <AccountCircleIcon />, href: '#profile' },
		{ text: "Settings", icon: <SettingsIcon />, href: '#settings' },
		{ text: "More", icon: <MenuIcon />, href: '#more' },
	];

	return (
		<Box
			flex={1}
			p={menuOpen ? '2' : '0'}
			sx={{
				display: { xs: menuOpen ? "block" : "none", sm: "block" },
				maxWidth: { xs: '80px', sm: 360 },
				minWidth: { xs: '70px', sm: 'auto' },
				flex: { xs: 'none', sm: 1 },
				position: 'sticky',
				top: 0,
				height: '100vh',
			}}
		>
			<Box
				sx={{
					position: 'relative',
					p: menuOpen ? 2 : 0,
					borderRadius: 4,
					background: theme.palette.mode === 'light'
						? 'rgba(255, 255, 255, 0.6)'
						: 'rgba(0, 0, 0, 0.6)',
					backdropFilter: 'blur(12px)',
					boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
					border: theme.palette.mode === 'light'
						? '1px solid rgba(255, 255, 255, 0.18)'
						: '1px solid rgba(255, 255, 255, 0.05)',
					height: 'calc(100vh - 32px)',
					display: 'flex',
					flexDirection: 'column'
				}}
			>
				<List>
					{menuItems.map((item, index) => {
						const isActive = activeItem === item.href;
						return (
							<ListItem key={index} disablePadding sx={{ mb: 1 }}>
								<ListItemButton
									component="a"
									href={item.href}
									onClick={() => setActiveItem(item.href)}
									sx={{
										width: '100px',
										borderRadius: '16px',
										transition: 'all 0.3s ease',
										backgroundColor: isActive ? 'rgba(25, 118, 210, 0.12)' : 'transparent',
										boxShadow: isActive ? '0 4px 12px rgba(0,0,0,0.05)' : 'none',
										transform: isActive ? 'translateX(3px)' : 'none',
										justifyContent: { xs: 'center', sm: 'initial' },
										px: { xs: 0, sm: 2 },
										'&:hover': {
											backgroundColor: 'rgba(25, 118, 210, 0.08)',
											transform: 'translateX(3px)',
											boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
											'& .MuiListItemIcon-root': {
												color: '#1976d2',
												transform: 'scale(0.9)',
											},
											'& .MuiListItemText-primary': {
												color: '#1976d2',
												fontWeight: 'bold',
											}
										}
									}}
								>
									<ListItemIcon sx={{
										minWidth: { xs: 'auto', sm: '40px' },
										transition: 'color 0.3s ease, transform 0.3s ease',
										color: isActive ? '#1976d2' : 'text.secondary',
										transform: isActive ? 'scale(1.1)' : 'none',
										mr: { xs: 0, sm: 'auto' },
										justifyContent: 'center'
									}}>
										{item.icon}
									</ListItemIcon>
									<ListItemText
										primary={item.text}
										sx={{ display: { xs: 'none', sm: 'block' } }}
										primaryTypographyProps={{
											fontSize: '1rem',
											fontWeight: isActive ? 'bold' : 500,
											transition: 'color 0.3s ease, font-weight 0.3s ease',
											color: isActive ? '#1976d2' : 'text.primary'
										}}
									/>
								</ListItemButton>
							</ListItem>
						);
					})}
					<ListItem disablePadding>
						<ListItemButton>
							<ListItemIcon>
								<BedtimeIcon
									onClick={(e) => setMode(mode === 'light' ? 'dark' : 'light')} />
							</ListItemIcon>
							{menuOpen ? '' : <Switch

								onChange={e => setMode(mode === 'light' ? 'dark' : 'light')}
							/>}

						</ListItemButton>
					</ListItem>
				</List>
				<Add />
			</Box>
		</Box>
	)
}

export default Sidebar
