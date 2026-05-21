import {
IonButton,
IonContent,
IonInput,
IonItem,
IonPage,
IonTitle,
IonToolbar,
IonHeader
} from '@ionic/react'

import { supabase } from '../supabase'

const Home: React.FC = () => {

const loginWithGoogle = async () => {
await supabase.auth.signInWithOAuth({
provider: 'google',
})
}

return (
<IonPage>
<IonHeader>
<IonToolbar>
<IonTitle>Login</IonTitle>
</IonToolbar>
</IonHeader>

<IonContent className="ion-padding">

<IonItem>
<IonInput
type="email"
placeholder="Email"
/>
</IonItem>

<br />

<IonItem>
<IonInput
type="password"
placeholder="Password"
/>
</IonItem>

<br />

<IonButton expand="block">
LOGIN
</IonButton>

<IonButton
expand="block"
fill="clear"
>
REGISTER
</IonButton>

<IonButton
expand="block"
fill="outline"
onClick={loginWithGoogle}
>
CONTINUE WITH GOOGLE
</IonButton>

</IonContent>
</IonPage>
)
}

export default Home
