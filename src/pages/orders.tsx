import React from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  FlatList,
} from "react-native";
import {Ionicons} from"@expo/vector-icons";
import {ms,s,vs } from"react-native-size-matters";

export type OrderItem = {
  id:string;
  name:string;
  price:number;
  quantity:number;
};
export type Order = {
  id:string;
  orderNum?:string;
  restaurantName:string;
  restaurantImage:string;
  itemsCount:number;
  totalPrice:number;
  status:string;
  estimatedTime?:string;
  items?:OrderItem[];
};

type ordersProps = {
  orders?:Order[];
  orderSomething?:()=>void;
  onSelectOrder?:(order:Order)=>void;
};

const Orders=({
  orders=[],
  orderSomething,
  onSelectOrder,
}: ordersProps)=>{
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.header_title}>Orders</Text>
      </View>
      {orders.length ===0?(
        <View style={styles.content}>
          <View style={styles.iconCircle}>
            <Ionicons name="receipt-outline" size={ms(36)} color="#111C17" />
          </View>

          <Text style={styles.title}>No orders yet</Text>
          <Text style={styles.subtitle}>
            When you place an order, you can track it here.
          </Text>

          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={orderSomething}
          >
            <Text style={styles.buttonText}>Order something</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item)=>item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({item})=>(
            <TouchableOpacity
              style={styles.orderCard}
              activeOpacity={0.8}
              onPress={()=> onSelectOrder?.(item)}
            >
              <Image
                source={{ uri:item.restaurantImage}}
                style={styles.orderImage}
              />
              <View style={styles.orderInfo}>
                <Text style={styles.restaurantName}>
                  {item.restaurantName}
                </Text>
                <Text style={styles.orderMeta}>
                  {item.itemsCount} {item.itemsCount === 1 ? "item" : "items"} · $
                  {item.totalPrice.toFixed(2)}
                </Text>

                <View
                  style={[
                    styles.statusBadge,
                    item.status!=="Delivered" && styles.activeStatusBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      item.status!=="Delivered" && styles.activeStatusText,
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>

              <Ionicons name="chevron-forward" size={ms(20)} color="#69736D" />
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#f4f1f7",
  },
  header:{
    paddingHorizontal:s(20),
    paddingTop:vs(40),
    paddingBottom:vs(10),
  },
  header_title: {
    fontSize:ms(30),
    fontWeight:"700",
    color:"#17231D",
  },
  content:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    paddingHorizontal:s(30),
  },
  title: {
    fontSize:ms(17),
    fontWeight:"600",
    color:"#17231D",
    marginBottom:vs(20),
  },
  subtitle: {
    fontSize:ms(15),
    fontWeight:"500",
    color:"#69736D",
    textAlign:"center",
    marginBottom:vs(12),
  },
  button: {
    backgroundColor:"#17231D",
    paddingVertical:vs(13),
    paddingHorizontal:s(26),
    borderRadius:s(30),
    marginTop:vs(3),
  },
  buttonText:{
    color:"#FFFFFF",
    fontSize:ms(14),
    fontWeight:"500",
  },
  iconCircle: {
    width:s(82),
    height:s(82),
    borderRadius:s(41),
    backgroundColor:"#ebb625",
    justifyContent:"center",
    alignItems:"center",
    marginBottom:vs(20),
  },
  listContent: {
    paddingHorizontal:s(20),
    paddingTop:vs(10),
    paddingBottom:vs(20),
  },
  orderCard: {
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"#FFFFFF",
    borderRadius:s(18),
    padding:s(14),
    marginBottom:vs(12),
    borderWidth:1,
    borderColor:"#ECEAE3",
  },
  orderImage:{
    width:s(58),
    height:s(58),
    borderRadius:s(12),
  },
  orderInfo:{
    flex:1,
    marginHorizontal:s(12),
  },
  restaurantName:{
    fontSize:ms(16),
    fontWeight:"700",
    color:"#17231D",
    marginBottom:vs(3),
  },
  orderMeta:{
    fontSize:ms(13),
    color:"#69736D",
    marginBottom:vs(6),
  },
  statusBadge: {
    alignSelf:"flex-start",
    backgroundColor:"#ECEAE3",
    paddingHorizontal:s(10),
    paddingVertical:vs(3),
    borderRadius:s(12),
  },
  statusText:{
    fontSize:ms(11),
    fontWeight:"600",
    color:"#4A554F",
  },
  activeStatusBadge:{
    backgroundColor:"#FFF3CD",
  },
  activeStatusText:{
    color:"#8A6100",
  },
});

export default Orders;