import { Avatar, Box, Button, ButtonGroup, Fab, IconButton, Modal, Stack, styled, TextField, Tooltip, Typography, Fade, Backdrop, useTheme } from '@mui/material'
import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import TagFacesIcon from '@mui/icons-material/TagFaces';
import ImageIcon from '@mui/icons-material/Image';
import VideoCameraBackIcon from '@mui/icons-material/VideoCameraBack';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import DateRangeIcon from '@mui/icons-material/DateRange';

const StyledModal = styled(Modal)({
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
})

const UserBox = styled(Box)({
	display: "flex",
	alignItems: "center",
	gap: "10px",
	marginBottom: "20px"
})

const Add = ({ modeOpen }) => {
	const theme = useTheme();
	const [open, setOpen] = useState(false);

	return (
		<Box sx={{
			background: theme.palette.mode === 'light'
				? 'rgba(255, 255, 255, 0.6)'
				: 'rgba(0, 0, 0, 0.6)',
		}}>
			<Tooltip
				onClick={(e) => setOpen(true)}
				title="Create Post"
				sx={{
					position: "fixed",
					bottom: 20,
					left: 20,
					'@keyframes pulse': {
						'0%': { boxShadow: '0 0 0 0 rgba(25, 118, 210, 0.7)' },
						'70%': { boxShadow: '0 0 0 10px rgba(25, 118, 210, 0)' },
						'100%': { boxShadow: '0 0 0 0 rgba(25, 118, 210, 0)' }
					},
					animation: 'pulse 2s infinite',
				}}
			>
				<Fab
					color="primary"
					aria-label="add"
					sx={{
						position: "fixed",
						bottom: modeOpen ? 20 : 130,
						left: modeOpen ? 10 : 10,
						background: 'linear-gradient(45deg, #1976d2, #9c27b0)',
						transition: 'transform 0.3s ease',
						'&:hover': {
							transform: 'rotate(90deg) scale(1.1)',
						}
					}}
				>
					<AddIcon />
				</Fab>
			</Tooltip>

			<StyledModal
				open={open}
				onClose={(e) => setOpen(false)}
				aria-labelledby="modal-modal-title"
				aria-describedby="modal-modal-description"
				closeAfterTransition
				slots={{ backdrop: Backdrop }}
				slotProps={{
					backdrop: {
						timeout: 500,
						sx: {
							backdropFilter: 'blur(5px)',
							background: theme.palette.mode === 'light'
								? 'rgba(255, 255, 255, 0.6)'
								: 'rgba(0, 0, 0, 0.6)',
						}
					}
				}}
			>
				<Fade in={open}>
					<Box
						width={400}
						height={280}
						p={3}
						borderRadius={5}
						sx={{
							background: theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(20, 20, 20, 0.9)',
							backdropFilter: 'blur(10px)',
							boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
							border: '1px solid rgba(255, 255, 255, 0.18)',
							outline: 'none',
							color: 'text.primary'
						}}
					>
						<Typography id="modal-modal-title" variant="h6" color='text.primary' textAlign="center" fontWeight={600} mb={2}>
							Create Post
						</Typography>
						<UserBox>
							<Avatar
								src='https://tse3.mm.bing.net/th/id/OIP.gg0YRptKIMTryLwV6Nx78wAAAA?pid=Api&P=0&h=180'
								sx={{ width: 40, height: 40, border: '2px solid #1976d2' }}
							/>
							<Typography fontWeight={600} variant='span' color="text.primary">
								John Deo
							</Typography>
						</UserBox>
						<TextField
							sx={{
								width: '100%',
								'& .MuiInputBase-root': {
									fontSize: '1.1rem',
									color: 'text.primary'
								}
							}}
							id="outlined-multiline-static"
							multiline
							rows={3}
							placeholder="What's on your mind?"
							variant='standard'
						/>
						<Stack direction='row' gap={1} mt={2} mb={3}>
							<TagFacesIcon color='primary' sx={{ cursor: 'pointer', '&:hover': { transform: 'scale(1.2)' } }} />
							<ImageIcon color='secondary' sx={{ cursor: 'pointer', '&:hover': { transform: 'scale(1.2)' } }} />
							<VideoCameraBackIcon color='success' sx={{ cursor: 'pointer', '&:hover': { transform: 'scale(1.2)' } }} />
							<PersonAddIcon color='error' sx={{ cursor: 'pointer', '&:hover': { transform: 'scale(1.2)' } }} />
						</Stack>
						<ButtonGroup fullWidth variant="contained" aria-label="Basic button group">
							<Button sx={{
								background: 'linear-gradient(45deg, #1976d2, #9c27b0)',
								fontWeight: 'bold'
							}}>Post</Button>
							<Button sx={{ width: "100px" }}><DateRangeIcon /></Button>
						</ButtonGroup>
					</Box>
				</Fade>
			</StyledModal>
		</Box>
	)
}

export default Add
