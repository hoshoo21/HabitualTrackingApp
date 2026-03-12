import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const Home = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}> Login</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
      },

    button:{
        backgroundColor:'rgba(0,0,0,0.3)',
        height:'7%',
        width:'70%',
        marginHorizontal:'auto',
        alignItems:'center',
        borderRadius:5,
    },
    buttonText:{
        fontSize:20,
        textAlign:'center',
        paddingTop:'10',
        paddingHorizontal:'30%'
   
    }

})