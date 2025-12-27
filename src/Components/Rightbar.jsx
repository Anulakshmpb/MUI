import React from 'react';
import { Avatar, AvatarGroup, Box, Divider, ImageList, ImageListItem, List, ListItem, ListItemAvatar, ListItemText, Typography, useTheme } from '@mui/material';

const Rightbar = () => {
  const theme = useTheme();

  return (
    <Box flex={2} p={2} sx={{ display: { xs: "none", sm: "block" } }}>
      <Box
        position='fixed'
        width={300}
        sx={{
          position: 'fixed',
          p: 2,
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
          // overflowY: 'auto',
          // Hide scrollbar for cleaner look
          '&::-webkit-scrollbar': {
            width: '0.4em',
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,0.1)',
            borderRadius: '4px',
          },
          '&:hover::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,0.2)',
          }
        }}
      >
        <Typography variant='h6' fontWeight={600} mb={2} color="text.primary">
          Online Friends
        </Typography>
        <AvatarGroup max={7} sx={{ justifyContent: 'flex-end', mb: 3 }}>
          <Avatar alt="Remy Sharp" src="https://images.pexels.com/photos/2104152/pexels-photo-2104152.jpeg?cs=srgb&dl=clouds-cold-dawn-2104152.jpg&fm=jpg" />
          <Avatar alt="Travis Howard" src="https://wallpapers.com/images/hd/professional-profile-pictures-1080-x-1080-460wjhrkbwdcp1ig.jpg" />
          <Avatar alt="Cindy Baker" src="https://tse3.mm.bing.net/th/id/OIP.kN8tEO6_wPf1PMEofLrdTgHaGh?pid=Api&P=0&h=180" />
          <Avatar alt="Agnes Walker" src="https://i.natgeofe.com/n/fba4cbb4-6a7f-4a4d-9e32-9f691cef8856/higts_southafrica_8502902-Edit_HR_4x3.jpg" />
          <Avatar alt="Trevor Henderson" src="https://tse1.mm.bing.net/th/id/OIP.L9B1n8lj7aocldq2QeKEtgHaHa?pid=Api&P=0&h=180" />
          <Avatar alt="Remy Sharp" src="https://tse4.mm.bing.net/th/id/OIP.IGNf7GuQaCqz_RPq5wCkPgHaLH?pid=Api&P=0&h=180" />
          <Avatar alt="Travis Howard" src="https://images.pexels.com/photos/2104152/pexels-photo-2104152.jpeg?cs=srgb&dl=clouds-cold-dawn-2104152.jpg&fm=jpg" />
          <Avatar alt="Cindy Baker" src="https://tse3.mm.bing.net/th/id/OIP.gg0YRptKIMTryLwV6Nx78wAAAA?pid=Api&P=0&h=180" />
          <Avatar alt="Agnes Walker" src="https://tse4.mm.bing.net/th/id/OIP.gg0YRptKIMTryLwV6Nx78wAAAA?pid=Api&P=0&h=180" />
          <Avatar alt="Trevor Henderson" src="https://tse4.mm.bing.net/th/id/OIP.gg0YRptKIMTryLwV6Nx78wAAAA?pid=Api&P=0&h=180" />
        </AvatarGroup>

        <Typography variant='h6' fontWeight={600} mt={2} mb={2} color="text.primary">
          Latest Photos
        </Typography>
        <ImageList cols={3} rowHeight={100} gap={8}>
          {[
            'https://tse3.mm.bing.net/th/id/OIP.gg0YRptKIMTryLwV6Nx78wAAAA?pid=Api&P=0&h=180',
            'https://images.pexels.com/photos/2104152/pexels-photo-2104152.jpeg?cs=srgb&dl=clouds-cold-dawn-2104152.jpg&fm=jpg',
            'https://i.natgeofe.com/n/fba4cbb4-6a7f-4a4d-9e32-9f691cef8856/higts_southafrica_8502902-Edit_HR_4x3.jpg',
            'https://tse1.mm.bing.net/th/id/OIP.sai2ObyFIip8dObZmSgEVQHaFj?pid=Api&P=0&h=180',
            'https://tse1.mm.bing.net/th/id/OIP.KVe7jlO7mDH4pfrOdYZGfgHaE8?pid=Api&P=0&h=180',
            'https://tse3.mm.bing.net/th/id/OIP.gg0YRptKIMTryLwV6Nx78wAAAA?pid=Api&P=0&h=180'
          ].map((item, index) => (
            <ImageListItem key={index}>
              <img
                src={item}
                alt={`Latest ${index}`}
                style={{
                  borderRadius: '8px',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            </ImageListItem>
          ))}
        </ImageList>

        <Typography variant='h6' fontWeight={600} mt={4} mb={1} color="text.primary">
          Latest Conversations
        </Typography>
        <List sx={{ width: '100%', bgcolor: 'transparent' }}>
          <ListItem alignItems="flex-start" sx={{
            borderRadius: 2,
            mb: 1,
            transition: 'background-color 0.2s',
            '&:hover': {
              bgcolor: 'rgba(0,0,0,0.03)',
              ...(theme.palette.mode === 'dark' && { bgcolor: 'rgba(255,255,255,0.05)' })
            }
          }}>
            <ListItemAvatar>
              <Avatar alt="Remy Sharp" src="https://tse4.mm.bing.net/th/id/OIP.IGNf7GuQaCqz_RPq5wCkPgHaLH?pid=Api&P=0&h=180" />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography fontWeight={500}>Active 5mins ago</Typography>
              }
              secondary={
                <React.Fragment>
                  <Typography
                    component="span"
                    variant="body2"
                    sx={{ color: 'text.primary', display: 'inline', fontWeight: 600 }}
                  >
                    Ali Connors
                  </Typography>
                  {" — I'll be in your neighborhood doing errands this…"}
                </React.Fragment>
              }
            />
          </ListItem>
          <Divider variant="inset" component="li" />
          <ListItem alignItems="flex-start" sx={{
            borderRadius: 2,
            mb: 1,
            mt: 1,
            transition: 'background-color 0.2s',
            '&:hover': {
              bgcolor: 'rgba(0,0,0,0.03)',
              ...(theme.palette.mode === 'dark' && { bgcolor: 'rgba(255,255,255,0.05)' })
            }
          }}>
            <ListItemAvatar>
              <Avatar alt="Travis Howard" src="https://tse4.mm.bing.net/th/id/OIP.IGNf7GuQaCqz_RPq5wCkPgHaLH?pid=Api&P=0&h=180" />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography fontWeight={500}>Summer BBQ</Typography>
              }
              secondary={
                <React.Fragment>
                  <Typography
                    component="span"
                    variant="body2"
                    sx={{ color: 'text.primary', display: 'inline', fontWeight: 600 }}
                  >
                    to Scott, Alex, Jennifer
                  </Typography>
                  {" — Wish I could come, but I'm out of town this…"}
                </React.Fragment>
              }
            />
          </ListItem>
          <Divider variant="inset" component="li" />
          <ListItem alignItems="flex-start" sx={{
            borderRadius: 2,
            mt: 1,
            transition: 'background-color 0.2s',
            '&:hover': {
              bgcolor: 'rgba(0,0,0,0.03)',
              ...(theme.palette.mode === 'dark' && { bgcolor: 'rgba(255,255,255,0.05)' })
            }
          }}>
            <ListItemAvatar>
              <Avatar alt="Cindy Baker" src="https://tse4.mm.bing.net/th/id/OIP.IGNf7GuQaCqz_RPq5wCkPgHaLH?pid=Api&P=0&h=180" />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography fontWeight={500}>Oui Oui</Typography>
              }
              secondary={
                <React.Fragment>
                  <Typography
                    component="span"
                    variant="body2"
                    sx={{ color: 'text.primary', display: 'inline', fontWeight: 600 }}
                  >
                    Sandra Adams
                  </Typography>
                  {' — Do you have Paris recommendations? Have you ever…'}
                </React.Fragment>
              }
            />
          </ListItem>
        </List>
      </Box>
    </Box>
  )
}

export default Rightbar
