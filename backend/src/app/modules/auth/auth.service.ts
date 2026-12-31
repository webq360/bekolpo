import config from '../../config';
import { UserModel } from '../user/user.model';
import { TAuth, TExternalProviderAuth } from './auth.interface';
import jwt, { JwtPayload } from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import AppError from '../../errors/handleAppError';
import httpStatus from 'http-status';
import { StatusCodes } from 'http-status-codes';

//register a user in database
const registerUserOnDB = async (payload: TAuth) => {
  const result = await UserModel.create(payload);
  return result;
};

//login an user with credentials
const loginUserFromDB = async (payload: TAuth) => {
  const identifier = (payload?.email || "").trim();
  const isUserExists = await UserModel.findOne({
    $or: [
      { email: identifier.toLowerCase() },
      { contactNo: identifier },
    ],
  });

  if (!isUserExists) {
    throw new AppError(httpStatus.NOT_FOUND, 'User does not exist with this email or phone!');
  }

  if (!isUserExists?.password) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      'This account is registered via Google login. Please use Google login.'
    );
  }

  if (!payload?.password) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Password is required');
  }

  const isPasswordMatched = await bcrypt.compare(
    payload.password,
    isUserExists.password
  );

  if (!isPasswordMatched) {
    throw new AppError(httpStatus.UNAUTHORIZED, 'Wrong Credentials!');
  }

  const user = await UserModel.findByIdAndUpdate(
    isUserExists?._id,
    { status: 'active' },
    { new: true }
  );

  return user;
};

//login an user with credentials
const loginUserUsingProviderFromDB = async (payload: TExternalProviderAuth) => {
  const isUserExists = await UserModel.findOne({
    email: payload?.email,
  });

  // Check if a user exists with the provided email
  if (!isUserExists) {
    const result = await UserModel.create(payload);

    const jwtPayload = {
      email: result?.email,
      role: result?.role,
    };

    //token
    const token = jwt.sign(jwtPayload, config.jwt_access_secret as string, {
      expiresIn: '24h',
    });

    const userObject = {
      user: result,
      accessToken: token,
    };

    return userObject;
  }

  const user = await UserModel.findByIdAndUpdate(
    isUserExists?._id,
    { status: 'active' },
    { new: true }
  );

  //generating token
  const jwtPayload = {
    email: isUserExists?.email,
    role: isUserExists?.role,
  };

  //token
  const token = jwt.sign(jwtPayload, config.jwt_access_secret as string, {
    expiresIn: '24h',
  });

  const userObject = {
    user: user,
    accessToken: token,
  };

  return userObject;
};

//logout current user and removing token from cookie
const logoutUserFromDB = async (id: string) => {
  await UserModel.findByIdAndUpdate(id, { new: true });
  return {};
};

const getMe = async (decodedUser: JwtPayload) => {
  const me = await UserModel.findById(decodedUser.userId).select('-password');

  if (!me) {
    throw new AppError(StatusCodes.NOT_FOUND, 'User not found');
  }

  return me;
};

export const AuthServices = {
  registerUserOnDB,
  loginUserFromDB,
  logoutUserFromDB,
  loginUserUsingProviderFromDB,
  getMe,
};
