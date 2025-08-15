using backend.Entities;

public class UserTableSchema : IUserTableSchema
{
    public string GetTableName()
    {
        return "users";
    }

    public IEnumerable<string> GetColumnNames()
    {
        return [
            "id",
            "email",
            "password",
            "first_name",
            "last_name",
            "user_bio",
            "img_url"
        ];
    }

    public string GetIdColumnnName()
    {
        return this.GetColumnNames().First();
    }

    public IEnumerable<object?> GetEntityPropertiesOrder(BaseEntity entity)
    {
        UserEntity userEntity = (UserEntity)entity;
        return [
            userEntity.Id,
            userEntity.Email,
            userEntity.Password,
            userEntity.FirstName,
            userEntity.LastName,
            userEntity.UserBio,
            userEntity.ImgUrl,
        ];
    }

    public BaseEntity ConstructEntityFromTableRow(IEnumerable<object?> tableRow)
    {
        // Special functions which allow to convert from object to string
        Func<object?, string> getStrDefault = (str) => { return str == null || str == DBNull.Value ? string.Empty : (string)str; };
        Func<object?, string?> getNullDefault = (str) => { return str == null || str == DBNull.Value ? null : (string)str; };
        Func<object?, int> getIntDefault = (val) => { return val == null || val == DBNull.Value ? 0 : Convert.ToInt32(val); };
        return new UserEntity
        (
            getIntDefault(tableRow.ElementAt(0)),
            getStrDefault(tableRow.ElementAt(1)),
            getStrDefault(tableRow.ElementAt(2)),
            getStrDefault(tableRow.ElementAt(3)),
            getStrDefault(tableRow.ElementAt(4)),
            getNullDefault(tableRow.ElementAt(5)),
            getNullDefault(tableRow.ElementAt(6))
        );
    }
}