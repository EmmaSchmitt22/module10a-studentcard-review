
//This component creates a student bio card that has an interactive button, whcih can be clicked to display additional information and reclicked to hide the additional information.

import React from 'react'; //had to add this to the provided code sample in order for it to render

function StudentCard(props) { {/defines student card component/}
const { name, major, year, bio, imageUrl } = props; //specific values in props
const [showBio, setShowBio] = React.useState(false); //state variable to toggle button on and off, allowing the profile to be dynamic
const toggleBio = () => {
setShowBio(!showBio);
};
return (
<div style={{ //outer contianer style elements
maxWidth: '350px',
padding: '20px',
border: '1px solid #ccc',
borderRadius: '12px',
fontFamily: 'Arial, sans-serif',
textAlign: 'center',
margin: '20px auto',
backgroundColor: '#f9f9f9',
boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
}}>
<img
src={imageUrl} //image
alt={name + "'s profile"} //inserts user's name + "profile"
style={{ width: '100px', height: '100px', borderRadius: '50%',
objectFit: 'cover', marginBottom: '12px' }}
/>
<h2 style={{ margin: '0', fontSize: '22px' }}>{name}</h2>
<p style={{ margin: '4px 0', fontSize: '16px' }}>{major} – 
{year}</p>
<button onClick={toggleBio} style={{ //triggers button click and reformats display
marginTop: '12px',
padding: '8px 16px',
fontSize: '14px',
borderRadius: '6px',
border: 'none',
cursor: 'pointer',
backgroundColor: '#007BFF',
color: 'white'
}}>
{showBio ? 'Hide Bio' : 'Show Bio'}
</button>
{showBio && <p style={{ marginTop: '16px', fontSize: '14px'
}}>{bio}</p>}
</div>
);
}
export default StudentCard; //allows files to be imported