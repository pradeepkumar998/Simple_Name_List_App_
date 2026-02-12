import React, { useState } from "react";
import { Text, View, Button, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';

const App = () => {

  const [name, setName] = useState([

    { id: "1", name: "Aman" },
    { id: "2", name: "Amit" },
    { id: "3", name: "Rahul" },
    { id: "4", name: "Praveen" },
    { id: "5", name: "Shivam" }

  ]);

  let [enterName, setEnterName] = useState("");

  const AddName = () => {
    if (enterName.trim() === "")
      return;

    setName([
      ...name,
      { id: Date.now().toString(), name: enterName }
    ]);
    setEnterName("");
  };


  const DeleteName = (id) => {
    const updateName = name.filter(item => item.id !== id)
    setName(updateName);
  };

  return (

    <View style={{ backgroundColor: '#4da4b2', flex: 1, padding: 15 }}>
      <Text style={Styles.nametxt}>Simple Name List App</Text>
      <View>
        <TextInput style={Styles.txtinput} placeholder="Enter your name" value={enterName} onChangeText={setEnterName} />

        <TouchableOpacity style={Styles.txtbtn} onPress={AddName}>
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Add Name</Text>
        </TouchableOpacity>
      </View>

      <FlatList

        data={name}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={Styles.scrollname}>
            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>{item.name}</Text>

            <TouchableOpacity Style={Styles.deleteBtn} onPress={() => DeleteName(item.id)}>
              <Text style={Styles.deletebtn}>Delete</Text>
            </TouchableOpacity>


          </View>
        )}
      />

    </View>

  );
};

const Styles = StyleSheet.create({

  deletebtn: {
    fontSize: 20,
  
    backgroundColor: '#e69147',
    padding: 5,
    color: 'white',
    margin: 5,
    borderRadius: 10

  },

  scrollname: {
    backgroundColor: "#a7d1e0",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  nametxt: {
    fontSize: 30,
    textAlign: 'center',
    marginTop: 80,
    padding: 10,
    fontWeight: 'bold',
    color: '#fff'
  },

  txtbtn: {

    backgroundColor: '#2e4b70',
    padding: 15,
    marginLeft: 130,
    borderRadius: 10,
    justifyContent: 'center',
    width: 100,
    margin: 20,

  },

  txtinput: {
    fontSize: 20,
    borderWidth: 2,
    borderColor: 'white',
    color: '#094640',
    fontWeight: 'bold',
    borderRadius: 20
  },

})


export default App;