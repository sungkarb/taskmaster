using backend.Entities;
using TaskMaster.WebApi.StoreBLL.Models;

namespace TaskMaster.WebApi.StoreBLL.Adapters.Interfaces;

public class UserModelAdapter : IUserModelAdapter
{
    public BaseEntity ConvertToEntity(BaseModel model)
    {
        UserModel userModel = (UserModel)model;
        UserEntity userEntity = new UserEntity(
            userModel.Id,
            userModel.Email,
            userModel.Password,
            userModel.FirstName,
            userModel.LastName,
            userModel.UserBio,
            userModel.ImgUrl
        );
        return userEntity;
    }

    public BaseModel ConvertToModel(BaseEntity entity)
    {
        UserEntity userEntity = (UserEntity)entity;
        UserModel userModel = new UserModel(
            userEntity.Id,
            userEntity.Email,
            userEntity.Password,
            userEntity.FirstName,
            userEntity.LastName,
            userEntity.UserBio,
            userEntity.ImgUrl
        );        
        return userModel;
    }
}