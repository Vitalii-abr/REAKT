const root = ReactDOM.createRoot(document.getElementById('root'));

const UserCard = (props) => {
const { photo, name, surname, phone, email, city, job } = props;

return (
<div className="user-card">
<img
className="user-photo"
src={photo || ""}
/>

<div className="user-info">
<h2 className="user-name">{name} {surname}</h2>

<div className="user-detail"><strong></strong> {phone}</div>
<div className="user-detail"><strong></strong> {email}</div>
<div className="user-detail"><strong></strong> {city}</div>
<div className="user-detail"><strong></strong> {job}</div>
</div>
</div>
);
};

const App = () => {
const user = {
photo: "https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211471.png",
name: "Віталій",
surname: "Абрамчук",
phone: "+380 67 123 45 67",
email: "vitalii.abramchuk@gmail.com",
city: "Київ, Україна",
job: "ELEKTRA",
};

return (
<div style={{ padding: "20px" }}>
<UserCard {...user} />
</div>
);
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);