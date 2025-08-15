using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Mvc;

/// <summary>
/// Helper class for sending user image onto imgbb server
/// </summary>
public class ImgBBSender
{
    private string apiKey;

    public ImgBBSender(string apiKey)
    {
        this.apiKey = apiKey;
    }

    /// <summary>
    /// Sends user image onto the server
    /// </summary>
    /// <param name="imgBase64">image formatted as base 64 string</param>
    /// <returns></returns>
    public async Task<string?> UploadUserImage(string imgBase64)
    {
        using HttpClient httpClient = new HttpClient();
        string url = $"https://api.imgbb.com/1/upload?key={this.apiKey}";
        using (var form = new MultipartFormDataContent())
        {
            form.Add(new StringContent(imgBase64), "image");
            HttpResponseMessage response = await httpClient.PostAsync(url, form);
            string responseString = await response.Content.ReadAsStringAsync();
            Console.WriteLine(responseString);
            ImgBBResponse? imgBBResponse = JsonSerializer.Deserialize<ImgBBResponse>(responseString);
            if (!response.IsSuccessStatusCode || imgBBResponse is null)
            {
                return null;
            }
            else
            {
                return imgBBResponse.Data.Image.Url;
            }
        }
    }
}

/// <summary>
/// Helper class to parse imgbb response from the server
/// </summary>
class ImgBBResponse
{
    [JsonPropertyName("data")]
    public required ImgBBData Data { get; set; }

    [JsonPropertyName("success")]
    public bool Success { get; set; }

    [JsonPropertyName("status")]
    public int Status { get; set; }
}

/// <summary>
/// Defines the main data block of the imgbb response
/// </summary>
class ImgBBData
{
    [JsonPropertyName("id")]
    public required string Id { get; set; }

    [JsonPropertyName("title")]
    public required string Title { get; set; }

    [JsonPropertyName("url_viewer")]
    public required string UrlViewer { get; set; }

    [JsonPropertyName("url")]
    public required string Url { get; set; }

    [JsonPropertyName("display_url")]
    public required string DisplayUrl { get; set; }
    
    [JsonPropertyName("width")]
    public required int Width { get; set; }

    [JsonPropertyName("height")]
    public required int Height { get; set; }

    [JsonPropertyName("size")]
    public required long Size { get; set; }

    [JsonPropertyName("time")]
    public required long Time { get; set; }

    [JsonPropertyName("expiration")]
    public required int Expiration { get; set; }

    [JsonPropertyName("image")]
    public required ImgBBImage Image { get; set; }

    [JsonPropertyName("thumb")]
    public required ImgBBImage Thumb { get; set; }

    [JsonPropertyName("medium")]
    public required ImgBBImage Medium { get; set; }

    [JsonPropertyName("delete_url")]
    public required string DeleteUrl { get; set; }
}

class ImgBBImage
{
    [JsonPropertyName("filename")]
    public required string Filename { get; set; }

    [JsonPropertyName("name")]
    public required string Name { get; set; }

    [JsonPropertyName("mime")]
    public required string Mime { get; set; }

    [JsonPropertyName("extension")]
    public required string Extension { get; set; }

    [JsonPropertyName("url")]
    public required string Url { get; set; }
}
