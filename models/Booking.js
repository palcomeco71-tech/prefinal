module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define("Booking", {
    title: {
     full_name: DataTypes.STRING,
      allowNull: false,
    },
   email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    end_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
   phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Booking.associate = (models) => {
    Booking.belongsTo(models.Flight);
  };
  return Booking;
};




