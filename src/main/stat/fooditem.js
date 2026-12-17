package com.example.foodorder.model;

public class FoodItem {
    private String name;
    private double price;

    public FoodItem(String name, double price) {
    this.name = name;
    this.price = price;
}

public double getPrice() {
    return price;
}
}