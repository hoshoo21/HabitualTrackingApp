import React, { useState } from 'react'
import { KeyboardAvoidingView ,Platform, StyleSheet, View } from 'react-native';
import {Button, Text, TextInput, useTheme} from 'react-native-paper';
const Auth = () => {
  const [signUp, setSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]= useState("");
  const theme = useTheme();
  const hanldeAuth  =async ()=>{    
    if (password==="" || email===""){
        setError("Please Enter email and password");
        return;
    }
    if(password.length <6){
        setError("Password must six characters long");
        return;
    }
  }
  const handleSwitchMode=()=>{
    setSignUp((prev)=>{
        prev = !prev;
    })
  }
  return (
    <KeyboardAvoidingView 
        style={styles.container}    
        behavior={Platform.OS==="ios"?"padding":"height"}>
         <View style={styles.content}>
                <Text style={styles.title} variant='headlineMedium'>{signUp?"Welcome Back":"Create Account"} </Text>
                <TextInput 
                    label = "email" 
                    autoCapitalize="none"
                    keyboardType="email-address"
                    placeholder="example@gmail.com"
                     mode='outlined'
                    contentStyle={styles.input}
                    onChangeText={setEmail}

               />
                <TextInput 
                    label = "password" 
                    autoCapitalize="none"
                    keyboardType=""
                    mode='outlined'
                    placeholder="Your password"
                    contentStyle={styles.input}
                    onChangeText={setPassword}
                />
                <Button 
                    mode="contained"
                    title="Sign-up"
                    style={styles.button} 
                    onPress={hanldeAuth}
                >{signUp? "Sign-In":"Sign-Up"} </Button>
                {error && <Text style={{color:theme.colors.red}}> {error}</Text>}
                <Button mode="text" onPress={handleSwitchMode}>
                    {signUp?
                        "Don't Have Account? Sign-Up":  "Already Have Account? Sign-In"
                      
                    }
                    
                </Button>
         </View>
    </KeyboardAvoidingView>
  )
}

export default Auth

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#f5f5f5",
        
    },
    content:{
        flex:1,
        padding :16,
        justifyContent:'center',
     
      
    },
    title:{
        textAlign:'center',
        fontSize:18,
        marginBottom:25
    },
    input:{
        marginBottom:25
    },
    button:{
        marginTop:15,
    }
    
})