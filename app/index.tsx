
import { FlatList, StyleSheet, Text, View, ScrollView, Dimensions, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const Perdidos = [
  {
    item:"Mochila" , image: "🎒"
  },

  {
    item:"Chave" , image: "🔑"
  },

  {
    item: "Fone" , image: "🎧"
  },
  {
    item: "Celular" , image: "📱"
  },
]




  


const {width} = Dimensions.get("window")

export default function Index() {
  return (
    <SafeAreaView style={style.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
      <View>
        <Text style={style.mainTitle}>Achados</Text>
        <Text style={style.mainTitle2}>& Perdidos</Text>
        <Text style={style.welcomeText}>SENAI - Ricardo Lerner • 12 ativos</Text>
      </View>

     

      <View style={style.section}>
        <Text style={style.sectionTitle}>Esta Semana --------------------------------</Text>
        </View>

        <View style={style.categoriaContainer}>
        <Text style={style.categoriaText}>Todos</Text>
        <Text style={style.categoriaText}>Perdidos</Text>
        <Text style={style.categoriaText}>Encontrados</Text>
        <Text style={style.categoriaText}>Retirados</Text>

      </View>

        <View>
        <FlatList        

          data={Perdidos}
          renderItem={(({ item }) => (
            
            <View style={style.Item}>

              <View style={style.emoji}>
              <Text >{item.image}</Text>
               </View>

              <View style={style.textoItem}>
              <Text>{item.item}</Text>
            </View>
              
              
             
            </View>

             
           
          ))} >

        </FlatList>
      </View>     

    

      </ScrollView>
    </SafeAreaView>


  );
}


const style = StyleSheet.create({
  container: {
    paddingTop: 10,
    paddingHorizontal: 15,
    backgroundColor: "#f7e7df",

    flex: 1 //ocupa a tela inteira
  },
  mainTitle: {
    paddingTop: 10,
    color: "#000000",
    fontSize: 20,
    fontWeight: "bold"
  },
   mainTitle2: {
    color: "#a00000",
    fontSize: 20,
    fontWeight: "bold"
  },
  Item: {
    height: 50,
    width: "100%",   
    backgroundColor:"#ffffff",
    marginBottom:15,
    borderRadius: 10,
    flexDirection: "row"
  },
  welcomeText: {
    color: "#423e3e",
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 25,
  },
  Imageitems: {
    
    borderRadius: 8,
    flexDirection: "row",
    backgroundColor: "#836f6f00",
    
    
  },
  categoriaText:{
    fontSize: 14,
    fontWeight: "bold",
    opacity: 0.8,
    border: "1px solid #3f3e3e",
    borderRadius: 20,
    paddingHorizontal: 10,
  },

  
  sectionTitle: {
    color: "#1a1919",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10
  },
  
  section: {
    marginBottom: 30
  },

  categoriaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  
  emoji: {
    alignItems: "center",
    justifyContent: "center",
  },

  textoItem: {
    paddingLeft: 30,
    justifyContent: "center"
  }
 
 
 
 


 

})
