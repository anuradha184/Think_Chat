/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.JsonObject;
import entity.User;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import socket.UserService;


@WebServlet(name = "UserSignIn", urlPatterns = {"/UserSignIn"})
@MultipartConfig
public class UserSignIn extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
      String countryCode = request.getPart("countryCode") != null ?
                             new BufferedReader(new InputStreamReader(request.getPart("countryCode").getInputStream())).readLine()
                             : null;
        String contactNo = request.getPart("contactNo") != null ?
                             new BufferedReader(new InputStreamReader(request.getPart("contactNo").getInputStream())).readLine()
                             : null;
        System.out.println("=== SIGN IN REQUEST RECEIVED ===");
        System.out.println("countryCode: " + request.getParameter("countryCode"));
        System.out.println("contactNo: " + request.getParameter("contactNo"));

        User user = UserService.getUserByPhone(countryCode, contactNo);
        JsonObject json = new JsonObject();
        if (user != null) {
            json.addProperty("status", true);
            json.addProperty("userId", user.getId());
            json.addProperty("message", "Login successful");
        } else {
            json.addProperty("status", false);
            json.addProperty("message", "User not found. Please sign up.");
        }
        response.getWriter().write(json.toString());
    }

}
