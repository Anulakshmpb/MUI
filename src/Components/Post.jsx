import React from 'react';
import { Avatar, Box, Card, CardActions, CardContent, CardHeader, CardMedia, Checkbox, IconButton, Typography } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import ShareIcon from '@mui/icons-material/Share';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CommentIcon from '@mui/icons-material/Comment';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';

const Post = ({ menuOpen }) => {
  return (
    <Box flex={4}
      p={menuOpen ? '0' : '2'}
    >
      <Card sx={{
        margin: menuOpen ? '1' : '3',
        borderRadius: '20px',
        boxShadow: '0 8px 40px -12px rgba(0,0,0,0.3)',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-10px)',
          boxShadow: '0 16px 70px -12.125px rgba(0,0,0,0.3)'
        }
      }}>
        <CardHeader
          avatar={
            <Avatar sx={{
              background: 'linear-gradient(45deg, #1976d2, #9c27b0)',
            }} aria-label="recipe">
              R
            </Avatar>
          }
          action={
            <IconButton aria-label="settings">
              <MoreVertIcon />
            </IconButton>
          }
          title={<Typography variant="h6" fontWeight={700}>John Doe</Typography>}
          subheader="September 14, 2022"
        />
        <CardMedia
          component="img"
          height={menuOpen ? "150" : "350"}
          image="https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?cs=srgb&dl=boat-exotic-freedom-1371360.jpg&fm=jpg"
          alt="Paella dish"
          sx={{
            objectFit: 'cover'
          }}
        />
        <CardContent>
          <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
            This impressive paella is a perfect party dish and a fun meal to cook
            together with your guests. Add 1 cup of frozen peas along with the mussels,
            if you like.
          </Typography>
        </CardContent>
        <CardActions disableSpacing sx={{ padding: '0 16px 16px 16px' }}>
          <IconButton aria-label="add to favorites">
            <Checkbox
              icon={<FavoriteBorder />}
              checkedIcon={<FavoriteIcon sx={{ color: "red" }} />}
            />
          </IconButton>
          <IconButton aria-label="comment">
            <CommentIcon />
          </IconButton>
          <IconButton aria-label="share">
            <ShareIcon />
          </IconButton>
          <Box flexGrow={1} />
          <IconButton aria-label="bookmark">
            <BookmarkBorderIcon />
          </IconButton>
        </CardActions>
      </Card>
    </Box>
  )
}

export default Post
