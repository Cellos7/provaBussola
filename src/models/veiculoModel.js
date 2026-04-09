const express = require("express");
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

VeiculoSchema = {
  modelo: { type: String, required: true },
  ano: { type: Number, required: true },
  placa: { type: String, required: true, unique: true },
};

module.exports = veiculoSchema;
