const express = require("express");
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

AcessorioSchema = {
  nome: { type: String, require: true },
};

module.exports = acessorioSchema;
