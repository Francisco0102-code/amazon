import { View, Text , Image,TouchableOpacity } from 'react-native'
import React from 'react'
import { StyleSheet } from 'react-native';
const index = () => {
  return (
    <View style={styles.container}>
      <Image source={require('@/assets/images/Amazon.png')} style={styles.image} />
    
 <View style={styles.button}>
  <TouchableOpacity style={styles.buttona}>
    <Text style={styles.buttonText}>Home</Text>
  </TouchableOpacity>
  <TouchableOpacity style={styles.buttona}>
    <Text style={styles.buttonText}>Search</Text>
  </TouchableOpacity>
  <TouchableOpacity style={styles.buttona}>
    <Text style={styles.buttonText}>Cart</Text>
  </TouchableOpacity>
  <TouchableOpacity style={styles.buttona}>
    <Text style={styles.buttonText}>Profile</Text>
  </TouchableOpacity>
  <TouchableOpacity style={styles.buttona}>
    <Text style={styles.buttonText}>Orders</Text>
  </TouchableOpacity>
  <TouchableOpacity style={styles.buttona}>
    <Text style={styles.buttonText}>Settings</Text>
  </TouchableOpacity>
</View>

</View>

  )
}

const styles = StyleSheet.create({
   container: {
    flex: 1,
    backgroundColor: '#232F3E',
    alignItems: 'flex-start'
  },
  image: {

    width: '100%',
    height: '100%',
    borderRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    resizeMode: 'cover',
    margin: 100,
    position: 'absolute',
    top: -340,
    left: -50,

  


    
  },
  button: {
     width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',

     marginTop: 30,
     marginBottom: 15,
     

  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold', 
  },
buttona:{
  top: 100,
    padding: 10,

  },

});

export default index