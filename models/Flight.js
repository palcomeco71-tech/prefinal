module.exports = (sequelize, DataTypes) => {
  const Flight = sequelize.define("Flight", {
    title: {
     full_name: DataTypes.STRING,
      allowNull: false,
    },
   emailflight_number : {
      type: DataTypes.STRING,
      allowNull: false,
    },
    end_datedeparture : {
      type: DataTypes.STRING,
      allowNull: false,
    },
   arrival : {
      type: DataTypes.STRING,
      allowNull: false,
    },
    departure_time : {
      type: DataTypes.DATE,
      allowNull: false,
    },
    arrival_time : {
      type: DataTypes.DATE,
      allowNull: false,
    },
    available_seats : {
      type: DataTypes.INT,
      allowNull: false,
    },
    price : {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    
  });
 Flight.associate = (models) => {
    Flight.hasMany(models.Booking);
  };
  return Flight;
};




