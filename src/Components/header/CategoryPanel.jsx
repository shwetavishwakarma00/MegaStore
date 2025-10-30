import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';



const CategoryPanel = ({open, onClose}) => {
  

    const DrawerList =(
        <Box sx={{width:250}} role="presentation" onClick={onClose}>
            <h1 className='font-[500] p-3 text-[18px]'>Shop By Category</h1>
        <List>
          {['Index', 'Starred','Send Email','Drafts'].map((text, index) => (
            <ListItem key={text} disablePadding>
                <ListItemButton>
                <ListItemText primary={text}/>
            </ListItemButton>
            </ListItem>
          ))}  
        </List>  

        <Divider/>  
        <List>
            {['All mail','Trash','Spam'].map((text,index) => (
            <ListItem key={text} disablePadding>
                <ListItemButton>
                <ListItemText primary={text}/>
            </ListItemButton>
            </ListItem>
        ))}
        </List>
        </Box>
    );
  return (
    <>
    <div>
        {/* <Button onClick={toggleDrawer(true)}>Open drawer</Button> */}
        <Drawer open={open} onClose={onClose}>
            {DrawerList}
        </Drawer>
    </div>
    </>
  )
}
export default CategoryPanel;
