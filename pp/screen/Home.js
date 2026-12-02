import React from "react";
import { Text, View, FlatList, ScrollView, StyleSheet } from "react-native-web";

class Home extends React.Component {
  constructor() {
    super();
    this.state = {
      rates: [],
    };
  }

  async componentDidMount() {
    const data = await fetch("https://api.frankfurter.dev/v2/rates?base=EUR");
    const jsonData = await data.json();
    this.setState({ rates: Array.isArray(jsonData) ? jsonData : [] });
  }

  render() {
    return (
      <ScrollView contentContainerStyle={styles.page}>
        <Text style={styles.pageTitle}>Conversion Rates To EUR</Text>
        <View style={styles.main}>
          <FlatList
            data={this.state.rates}
            keyExtractor={(item, index) => item.quote || index.toString()}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <Text style={styles.itemid}>Item: {item.quote}</Text>
                <Text style={styles.titles}>Rate: {item.rate}</Text>
              </View>
            )}
          />
        </View>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: "#eef6f8",
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 14,
    color: "#102a43",
  },
  main: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: 16,
    borderWidth: 2,
    borderRadius: 12,
    borderColor: "#0e7490",
    backgroundColor: "#ffffff",
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#dbeafe",
  },
  itemid: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0f172a",
  },
  titles: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0e7490",
  },
});

export default Home;