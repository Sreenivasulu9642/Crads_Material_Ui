import React, { useEffect, useState } from 'react'
import axios from 'axios'

import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { red } from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MoreVertIcon from '@mui/icons-material/MoreVert';









const ExpandMore = styled((props) => {
    const { expand, ...other } = props;
    return <IconButton {...other} />;
})(({ theme }) => ({
    marginLeft: 'auto',
    transition: theme.transitions.create('transform', {
        duration: theme.transitions.duration.shortest,
    }),
    variants: [
        {
            props: ({ expand }) => !expand,
            style: {
                transform: 'rotate(0deg)',
            },
        },
        {
            props: ({ expand }) => !!expand,
            style: {
                transform: 'rotate(180deg)',
            },
        },
    ],
}));





let date = [new Date().toDateString() + " "]







const ApiData = () => {
    // let count = 0

    let [count, update] = useState({});
    let [data, updateData] = useState([]);
    const [expanded, setExpanded] = React.useState(false);

    const handleExpandClick = () => {
        setExpanded(!expanded);
    };



    let time = new Date().toLocaleTimeString();
    useEffect(() => {
        let output = axios.get('https://fakestoreapi.in/api/products');
        output.then((e) => {
            updateData(e.data.products);
        })

        // setInterval(() => {
        //     time = new Date().toLocaleTimeString()
        //     // console.log(time)

        // }, 1000)





    }, [])
 
    const handleLike = (id) => {
        update((prevLikes) => ({
            ...prevLikes,
            [id]: (prevLikes[id] || 0) + 1
        }));

    };

    return (
        <div id='box' >
            {
                data.map((e) => {
                    return (
                        <div key={e.id} >
                            <Card sx={{ maxWidth: 300 }} >
                                <CardHeader

                                    avatar={
                                        <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
                                            VP
                                        </Avatar>
                                    }
                                    action={
                                        <IconButton aria-label="settings">
                                            <MoreVertIcon />
                                        </IconButton>
                                    }
                                    title={e.title.slice(0, 30)}
                                    subheader={date + time}




                                />
                                <CardMedia
                                    component="img"
                                    height="200"

                                    image={e.image}
                                    alt={e.title.slice(0, 15)}
                                    id='img'
                                />
                                <CardContent>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }} style={{ textAlign: 'center', fontSize: '20px', textTransform: 'uppercase' }}>
                                        {e.brand}
                                    </Typography>
                                </CardContent>
                                <CardActions disableSpacing>
                                    <IconButton aria-label="add to favorites" onClick={() => {
                                        handleLike(e.id)

                                    }

                                    }>
                                        <FavoriteIcon id='a' sx={{
                                            color: count[e.id] > 0 ? 'red' : 'inherit'
                                        }} />
                                    </IconButton>
                                    {count[e.id]}
                                    <IconButton aria-label="share">
                                        <ShareIcon />
                                    </IconButton>
                                    <ExpandMore
                                        expand={expanded}
                                        onClick={handleExpandClick}
                                        aria-expanded={expanded}
                                        aria-label="show more"
                                    >
                                        <ExpandMoreIcon />
                                    </ExpandMore>
                                </CardActions>
                                <Collapse in={expanded} timeout="auto" unmountOnExit >
                                    <CardContent>
                                        <Typography sx={{ marginBottom: 2 }}>Description</Typography>
                                        <Typography sx={{ marginBottom: 2 }}>
                                            {e.description.slice(0, 350)}
                                        </Typography>

                                    </CardContent>
                                </Collapse>
                            </Card>
                        </div>

                    )
                })
            }

        </div>
    )
}

export default ApiData
